import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { openTimerStore } from './timer-store.js';

const asset = name => readFileSync(new URL(`../public/${name}`, import.meta.url));
const assets = new Map([
  ['/', ['text/html; charset=utf-8', asset('index.html')]],
  ['/timer.js', ['text/javascript; charset=utf-8', asset('timer.js')]],
]);

function sendJson(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(body));
}

export function createTimerServer(store) {
  const server = createServer((request, response) => {
    const page = assets.get(request.url);
    if (request.method === 'GET' && page) {
      response.writeHead(200, { 'Content-Type': page[0] });
      return response.end(page[1]);
    }
    try {
      switch (`${request.method} ${request.url}`) {
        case 'GET /api/state':
          return sendJson(response, 200, { active: store.active() });
        case 'GET /api/history':
          return sendJson(response, 200, { sessions: store.history() });
        case 'POST /api/start': {
          const active = store.start();
          return active
            ? sendJson(response, 201, { active })
            : sendJson(response, 409, { error: 'A timer is already active.' });
        }
        case 'POST /api/stop': {
          const session = store.stop();
          return session
            ? sendJson(response, 200, { session })
            : sendJson(response, 409, { error: 'No timer is active.' });
        }
        default:
          return sendJson(response, 404, { error: 'Route not found.' });
      }
    } catch (error) {
      console.error(error.message);
      return sendJson(response, 500, { error: 'Could not read or save the timer.' });
    }
  });
  server.on('close', () => store.close());
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT || 3000);
  const store = openTimerStore(resolve(process.env.TIMER_DATABASE || 'data/timer.sqlite'));
  createTimerServer(store).listen(port, '127.0.0.1', () => {
    console.log(`Task Timer at http://127.0.0.1:${port}`);
  });
}
