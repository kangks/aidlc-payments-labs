// TimerServer: the HTTP server on 127.0.0.1. It reads the settings, serves the
// page from public/, answers the /api/ requests from TimerStore with the
// server's own clock, checks the Origin of Start and Stop, prints the startup
// and error lines, and shuts down cleanly on Ctrl+C or SIGTERM.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { realpathSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openStore } from './timer-store.js';

export const HOST = '127.0.0.1';
export const DEFAULT_PORT = 3000;
export const DEFAULT_DB_PATH = 'data/task-timer.db';
export const DEFAULT_PUBLIC_DIR = fileURLToPath(new URL('../public/', import.meta.url));

export const REASON_NOT_FOUND = 'Not found.';
export const REASON_METHOD = 'Method not allowed.';
export const REASON_ORIGIN = 'Requests from other websites are not accepted.';
export const REASON_DATABASE = 'The database could not be updated.';

const CONTENT_TYPES = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.ico', 'image/x-icon']
]);

// A startup problem, named by the port or file it concerns.
export class StartupError extends Error {
  constructor(subject, reason) {
    super(`${subject}: ${reason}`);
    this.name = 'StartupError';
    this.subject = subject;
    this.reason = reason;
  }
}

function oneLine(text) {
  return String(text).replace(/[\r\n]+/g, ' ');
}

function writeErrorLine(line) {
  process.stderr.write(`${line}\n`);
}

function isOutside(folder, target) {
  const relative = path.relative(folder, target);
  return (
    relative === '' ||
    relative === '..' ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  );
}

function readPort(value) {
  if (value === undefined) {
    return DEFAULT_PORT;
  }
  const port = Number(value);
  if (!/^\d+$/.test(value) || port < 1 || port > 65535) {
    throw new StartupError(`port ${value}`, 'PORT must be a whole number from 1 to 65535');
  }
  return port;
}

function readDbPath(value, cwd) {
  const folder = path.resolve(cwd);
  const configured = value === undefined || value === '' ? DEFAULT_DB_PATH : value;
  const dbPath = path.resolve(folder, configured);
  if (isOutside(folder, dbPath)) {
    throw new StartupError(dbPath, 'outside the project folder');
  }
  return dbPath;
}

// Reads PORT and TASK_TIMER_DB. The database path is made absolute from cwd
// (links are not followed) and must lie inside cwd.
export function readSettings(env, cwd) {
  return { port: readPort(env.PORT), dbPath: readDbPath(env.TASK_TIMER_DB, cwd) };
}

function sendJson(response, status, body, headers = {}) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers
  });
  response.end(JSON.stringify(body));
}

function sendPlain(response, status, text, headers = {}) {
  response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', ...headers });
  response.end(`${text}\n`);
}

function createApiRoutes(store) {
  return new Map([
    ['/api/state', { method: 'GET', isWrite: false, run: () => ({ ok: true, state: store.getState() }) }],
    ['/api/start', { method: 'POST', isWrite: true, run: (at) => store.start(at) }],
    ['/api/stop', { method: 'POST', isWrite: true, run: (at) => store.stop(at) }]
  ]);
}

function isAllowedWrite(request, port) {
  const origin = request.headers.origin;
  return origin === undefined || origin === `http://${HOST}:${port}`;
}

function handleApi(context, request, response, requestPath) {
  const { routes, now, errorLog, getPort } = context;
  const at = now();
  const route = routes.get(requestPath);
  if (!route) {
    sendJson(response, 404, { reason: REASON_NOT_FOUND, serverNow: at });
    return;
  }
  if (request.method !== route.method) {
    sendJson(response, 405, { reason: REASON_METHOD, serverNow: at }, { Allow: route.method });
    return;
  }
  if (route.isWrite && !isAllowedWrite(request, getPort())) {
    sendJson(response, 403, { reason: REASON_ORIGIN, serverNow: at });
    return;
  }
  let result;
  try {
    result = route.run(at);
  } catch (error) {
    errorLog(oneLine(`Task Timer error: ${request.method} ${requestPath}: ${error.message}`));
    sendJson(response, 500, { reason: REASON_DATABASE, serverNow: at });
    return;
  }
  const { running, history } = result.state;
  if (result.ok) {
    sendJson(response, 200, { running, history, serverNow: at });
  } else {
    sendJson(response, 409, { reason: result.reason, running, history, serverNow: at });
  }
}

// Maps a request path to a regular file inside publicDir, or null.
async function findPageFile(publicDir, requestPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(requestPath);
  } catch {
    return null;
  }
  if (!decoded.startsWith('/') || decoded.includes('\0')) {
    return null;
  }
  const relative = decoded === '/' ? 'index.html' : decoded.slice(1);
  const filePath = path.resolve(publicDir, relative);
  if (isOutside(publicDir, filePath)) {
    return null;
  }
  try {
    const info = await stat(filePath);
    return info.isFile() ? filePath : null;
  } catch {
    return null;
  }
}

async function handlePage(context, request, response, requestPath) {
  const filePath = await findPageFile(context.publicDir, requestPath);
  if (!filePath) {
    sendPlain(response, 404, 'Not found');
    return;
  }
  if (request.method !== 'GET') {
    sendPlain(response, 405, 'Method not allowed', { Allow: 'GET' });
    return;
  }
  const content = await readFile(filePath);
  const contentType = CONTENT_TYPES.get(path.extname(filePath)) ?? 'application/octet-stream';
  response.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
  response.end(content);
}

function createHandler(context) {
  return async (request, response) => {
    // The body is never read: it is discarded so the connection stays usable.
    request.resume();
    const requestPath = request.url.split('?')[0];
    try {
      if (requestPath.startsWith('/api/')) {
        handleApi(context, request, response, requestPath);
      } else {
        await handlePage(context, request, response, requestPath);
      }
    } catch (error) {
      context.errorLog(oneLine(`Task Timer error: ${request.method} ${requestPath}: ${error.message}`));
      if (!response.headersSent) {
        sendPlain(response, 500, 'Server error');
      } else {
        response.destroy();
      }
    }
  };
}

function listen(server, port) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, HOST, () => {
      server.off('error', reject);
      resolve();
    });
  });
}

function openOwnStore(dbPath) {
  try {
    return openStore(dbPath);
  } catch (error) {
    throw new StartupError(dbPath, error.message);
  }
}

function describeListenError(error) {
  if (error.code === 'EADDRINUSE') {
    return 'the port is already in use';
  }
  if (error.code === 'EACCES') {
    return 'permission denied for this port';
  }
  return error.message;
}

// Starts the server on 127.0.0.1. A given store is used as it is (tests);
// otherwise the store at dbPath is opened and closed again on close().
export async function startServer({
  port,
  dbPath,
  store,
  now = Date.now,
  publicDir = DEFAULT_PUBLIC_DIR,
  errorLog = writeErrorLine
} = {}) {
  const ownsStore = !store;
  const activeStore = store ?? openOwnStore(dbPath);
  let listeningPort = port;
  const context = {
    routes: createApiRoutes(activeStore),
    now,
    errorLog,
    publicDir: path.resolve(publicDir),
    getPort: () => listeningPort
  };
  const server = http.createServer(createHandler(context));
  try {
    await listen(server, port);
  } catch (error) {
    if (ownsStore) {
      activeStore.close();
    }
    throw new StartupError(`port ${port}`, describeListenError(error));
  }
  listeningPort = server.address().port;
  let closing;
  return {
    server,
    port: listeningPort,
    url: `http://${HOST}:${listeningPort}`,
    close() {
      closing ??= new Promise((resolve, reject) => {
        server.close((error) => {
          if (ownsStore) {
            activeStore.close();
          }
          if (error) {
            reject(error);
          } else {
            resolve();
          }
        });
      });
      return closing;
    }
  };
}

// On the first SIGINT or SIGTERM: stop taking connections, let requests in
// progress finish, close the database and exit 0. A second signal is ignored.
function stopOnSignals(running) {
  let isStopping = false;
  const onSignal = () => {
    if (isStopping) {
      return;
    }
    isStopping = true;
    running.close().then(
      () => process.exit(0),
      (error) => {
        writeErrorLine(oneLine(`Task Timer error: shutdown: ${error.message}`));
        process.exit(1);
      }
    );
  };
  process.on('SIGINT', onSignal);
  process.on('SIGTERM', onSignal);
}

export async function main() {
  try {
    const settings = readSettings(process.env, process.cwd());
    const running = await startServer(settings);
    process.stdout.write(`Task Timer on ${running.url}\n`);
    stopOnSignals(running);
  } catch (error) {
    const subject = error instanceof StartupError ? error.subject : 'startup';
    const reason = error instanceof StartupError ? error.reason : error.message;
    writeErrorLine(oneLine(`Task Timer could not start: ${subject}: ${reason}`));
    process.exitCode = 1;
  }
}

function isStartedDirectly() {
  if (!process.argv[1]) {
    return false;
  }
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (isStartedDirectly()) {
  main();
}
