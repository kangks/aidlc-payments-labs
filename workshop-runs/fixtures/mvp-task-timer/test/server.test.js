// Integration tests: real HTTP requests against a real SQLite file.
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createTimerServer } from '../src/server.js';
import { openTimerStore } from '../src/timer-store.js';

async function launch(t, database) {
  const server = createTimerServer(openTimerStore(database));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const close = async () => {
    if (!server.listening) return;
    server.closeAllConnections();
    await new Promise((resolve, reject) => server.close(error => (error ? reject(error) : resolve())));
  };
  t.after(close);
  return {
    close,
    async call(method, path) {
      const response = await fetch(`http://127.0.0.1:${server.address().port}${path}`, { method });
      return { status: response.status, type: response.headers.get('content-type'), text: await response.text() };
    },
  };
}

async function temporaryDatabase(t) {
  const directory = await mkdtemp(join(tmpdir(), 'timer-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return join(directory, 'timer.sqlite');
}

const json = result => JSON.parse(result.text);

test('integration: serves the page and its client script', async t => {
  const app = await launch(t, await temporaryDatabase(t));
  const page = await app.call('GET', '/');
  assert.equal(page.status, 200);
  assert.match(page.text, /Start<\/button>.*Stop<\/button>/s);
  const script = await app.call('GET', '/timer.js');
  assert.equal(script.status, 200);
  assert.match(script.type, /^text\/javascript/);
});

test('integration: overlapping starts create exactly one session', async t => {
  const app = await launch(t, await temporaryDatabase(t));
  const results = await Promise.all([app.call('POST', '/api/start'), app.call('POST', '/api/start')]);
  assert.deepEqual(results.map(result => result.status).sort(), [201, 409]);
});

test('integration: stop when idle returns 409 and leaves history empty', async t => {
  const app = await launch(t, await temporaryDatabase(t));
  assert.equal((await app.call('POST', '/api/stop')).status, 409);
  assert.deepEqual(json(await app.call('GET', '/api/history')), { sessions: [] });
});

test('integration: an active session survives a server restart', async t => {
  const database = await temporaryDatabase(t);
  const before = await launch(t, database);
  const { active } = json(await before.call('POST', '/api/start'));
  await before.close();
  const after = await launch(t, database);
  assert.deepEqual(json(await after.call('GET', '/api/state')), { active });
});

test('integration: Start, Stop, History and order survive a server restart', async t => {
  const database = await temporaryDatabase(t);
  const before = await launch(t, database);
  const saved = [];
  for (let index = 0; index < 2; index += 1) {
    assert.equal((await before.call('POST', '/api/start')).status, 201);
    saved.unshift(json(await before.call('POST', '/api/stop')).session);
  }
  await before.close();
  const after = await launch(t, database);
  assert.deepEqual(json(await after.call('GET', '/api/state')), { active: null });
  assert.deepEqual(json(await after.call('GET', '/api/history')), { sessions: saved });
});

test('integration: unknown routes return 404', async t => {
  const app = await launch(t, await temporaryDatabase(t));
  assert.equal((await app.call('GET', '/nope')).status, 404);
});
