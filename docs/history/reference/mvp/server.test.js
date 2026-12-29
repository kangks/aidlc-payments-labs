import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createTimerServer } from './server.js';

async function launch(database, now) {
  const server = createTimerServer(database, now);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  return {
    close: async () => {
      if (server.listening) await new Promise((resolve, reject) => {
        server.close(error => error ? reject(error) : resolve());
      });
    },
    request: (path, method = 'GET') => fetch(`${base}${path}`, { method }),
  };
}

test('serves the timer page and client code', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'timer-test-'));
  const app = await launch(join(directory, 'timer.sqlite'));
  t.after(async () => { await app.close(); await rm(directory, { recursive: true, force: true }); });
  const page = await app.request('/');
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Start<\/button>.*Stop<\/button>/s);
  const script = await app.request('/timer.js');
  assert.equal(script.status, 200);
  assert.match(script.headers.get('content-type'), /^text\/javascript/);
  assert.match(await script.text(), /\/api\/history/);
});

test('persists active and completed sessions across restart, with stable newest-first history', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'timer-test-'));
  const database = join(directory, 'timer.sqlite');
  let time = 1000;
  let app = await launch(database, () => time);
  t.after(async () => { await app.close(); await rm(directory, { recursive: true, force: true }); });
  const request = (...args) => app.request(...args);
  assert.deepEqual(await (await request('/api/history')).json(), { sessions: [] });
  assert.equal((await request('/api/stop', 'POST')).status, 409);
  const starts = await Promise.all([request('/api/start', 'POST'), request('/api/start', 'POST')]);
  assert.deepEqual(starts.map(response => response.status).sort(), [201, 409]);
  const first = (await starts.find(response => response.status === 201).json()).active;
  await starts.find(response => response.status === 409).text();
  await app.close();
  app = await launch(database, () => time);
  assert.deepEqual(await (await request('/api/state')).json(), { active: first });
  time = 2000;
  const stopped = await request('/api/stop', 'POST');
  assert.equal(stopped.status, 200);
  const saved = (await stopped.json()).session;
  assert.deepEqual(saved, { ...first, stopMs: time });
  const next = (await (await request('/api/start', 'POST')).json()).active;
  const recent = (await (await request('/api/stop', 'POST')).json()).session;
  assert.deepEqual(recent, { ...next, stopMs: time });
  await app.close();
  app = await launch(database, () => time);
  assert.deepEqual(await (await request('/api/state')).json(), { active: null });
  assert.deepEqual(await (await request('/api/history')).json(), { sessions: [recent, saved] });
});
