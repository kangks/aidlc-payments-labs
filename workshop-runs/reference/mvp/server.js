import { createServer } from 'node:http';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';

const assets = new Map([
  ['/', ['text/html; charset=utf-8', readFileSync(new URL('./public/index.html', import.meta.url))]],
  ['/timer.js', ['text/javascript; charset=utf-8', readFileSync(new URL('./public/timer.js', import.meta.url))]],
]);

function sendJson(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(body));
}

export function createTimerServer(database, now = Date.now) {
  mkdirSync(dirname(database), { recursive: true });
  const db = new DatabaseSync(database);
  db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY,
      start_ms INTEGER NOT NULL,
      stop_ms INTEGER
    );
    CREATE UNIQUE INDEX IF NOT EXISTS one_active_session
      ON sessions((1)) WHERE stop_ms IS NULL;
  `);
  const active = db.prepare('SELECT id, start_ms AS startMs FROM sessions WHERE stop_ms IS NULL');
  const history = db.prepare(`
    SELECT id, start_ms AS startMs, stop_ms AS stopMs FROM sessions
    WHERE stop_ms IS NOT NULL ORDER BY stop_ms DESC, id DESC
  `);
  const start = db.prepare(`
    INSERT INTO sessions (start_ms) VALUES (?) ON CONFLICT DO NOTHING
    RETURNING id, start_ms AS startMs
  `);
  const stop = db.prepare(`
    UPDATE sessions SET stop_ms = max(start_ms, ?) WHERE stop_ms IS NULL
    RETURNING id, start_ms AS startMs, stop_ms AS stopMs
  `);
  const server = createServer((request, response) => {
    const path = request.url;
    const asset = assets.get(path);
    if (request.method === 'GET' && asset) {
      response.writeHead(200, { 'Content-Type': asset[0] });
      return response.end(asset[1]);
    }
    try {
      switch (`${request.method} ${path}`) {
        case 'GET /api/state':
          return sendJson(response, 200, { active: active.get() ?? null });
        case 'GET /api/history':
          return sendJson(response, 200, { sessions: history.all() });
        case 'POST /api/start': {
          const session = start.get(now());
          return session
            ? sendJson(response, 201, { active: session })
            : sendJson(response, 409, { error: 'A timer is already active.' });
        }
        case 'POST /api/stop': {
          const session = stop.get(now());
          return session
            ? sendJson(response, 200, { session })
            : sendJson(response, 409, { error: 'No timer is active.' });
        }
        default:
          return sendJson(response, 404, { error: 'Route not found.' });
      }
    } catch (error) {
      console.error(error);
      return sendJson(response, 500, { error: 'Could not read or save the timer.' });
    }
  });
  server.on('close', () => db.close());
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT || 3000);
  const database = resolve(process.env.TIMER_DATABASE || 'data/timer.sqlite');
  createTimerServer(database).listen(port, '127.0.0.1', () => {
    console.log(`Task Timer at http://127.0.0.1:${port}`);
  });
}
