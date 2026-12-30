// In-process tests for TimerServer: a server on a free port with a temporary
// database and a controlled clock.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { openStore } from '../src/timer-store.js';
import {
  startServer,
  readSettings,
  StartupError,
  DEFAULT_PORT,
  REASON_ORIGIN,
  REASON_DATABASE
} from '../src/timer-server.js';
import { makeTempFolder, sendRequest } from './helpers.js';

const T = 1_767_000_000_000;
const PAGE_TEXT = '<!doctype html><title>Task Timer</title>';

async function startTestServer(t, options = {}) {
  const folder = makeTempFolder(t, 'task-timer-server-');
  const publicDir = path.join(folder, 'public');
  mkdirSync(publicDir);
  writeFileSync(path.join(publicDir, 'index.html'), PAGE_TEXT);
  writeFileSync(path.join(folder, 'secret.txt'), 'outside public');
  const clock = { now: T };
  const errorLines = [];
  const running = await startServer({
    port: 0,
    dbPath: path.join(folder, 'timer.db'),
    now: () => clock.now,
    publicDir,
    errorLog: (line) => errorLines.push(line),
    ...options
  });
  t.after(() => running.close());
  const call = (requestPath, requestOptions) => sendRequest(running.port, requestPath, requestOptions);
  return { running, clock, errorLines, call, ownOrigin: running.url };
}

test('GET /api/state returns running, history and serverNow', async (t) => {
  const { call } = await startTestServer(t);
  const reply = await call('/api/state');
  assert.equal(reply.status, 200);
  assert.deepEqual(reply.json, { running: null, history: [], serverNow: T });
});

test('Start then Stop reply 200 with the new state', async (t) => {
  const { call, clock } = await startTestServer(t);
  const started = await call('/api/start', { method: 'POST' });
  assert.equal(started.status, 200);
  assert.equal(started.json.running.startedAt, T);
  assert.equal(started.json.serverNow, T);

  clock.now = T + 5000;
  const stopped = await call('/api/stop', { method: 'POST' });
  assert.equal(stopped.status, 200);
  assert.equal(stopped.json.running, null);
  assert.deepEqual(stopped.json.history, [
    { id: started.json.running.id, startedAt: T, stoppedAt: T + 5000, durationMs: 5000 }
  ]);
  assert.equal(stopped.json.serverNow, T + 5000);
});

test('Start while running and Stop while idle reply 409 with the reason and the state', async (t) => {
  const { call } = await startTestServer(t);
  await call('/api/start', { method: 'POST' });
  const startAgain = await call('/api/start', { method: 'POST' });
  assert.equal(startAgain.status, 409);
  assert.equal(startAgain.json.reason, 'A session is already running.');
  assert.equal(startAgain.json.running.startedAt, T);
  assert.deepEqual(startAgain.json.history, []);
  assert.equal(startAgain.json.serverNow, T);

  await call('/api/stop', { method: 'POST' });
  const stopAgain = await call('/api/stop', { method: 'POST' });
  assert.equal(stopAgain.status, 409);
  assert.equal(stopAgain.json.reason, 'No session is running.');
  assert.equal(stopAgain.json.running, null);
  assert.equal(stopAgain.json.history.length, 1);
});

test('Two Start requests together give one 200 and one 409; two Stops likewise', async (t) => {
  const { call } = await startTestServer(t);
  const starts = await Promise.all([
    call('/api/start', { method: 'POST' }),
    call('/api/start', { method: 'POST' })
  ]);
  assert.deepEqual(starts.map((reply) => reply.status).sort(), [200, 409]);

  const stops = await Promise.all([
    call('/api/stop', { method: 'POST' }),
    call('/api/stop', { method: 'POST' })
  ]);
  assert.deepEqual(stops.map((reply) => reply.status).sort(), [200, 409]);
  const state = await call('/api/state');
  assert.equal(state.json.running, null);
  assert.equal(state.json.history.length, 1);
});

test('A foreign Origin on Start and Stop gives 403; own Origin and no Origin succeed', async (t) => {
  const { call, ownOrigin } = await startTestServer(t);
  const foreignHeaders = { headers: { Origin: 'http://evil.example' } };
  const localhostHeaders = { headers: { Origin: ownOrigin.replace('127.0.0.1', 'localhost') } };

  for (const headers of [foreignHeaders, localhostHeaders]) {
    const start = await call('/api/start', { method: 'POST', ...headers });
    assert.equal(start.status, 403);
    assert.deepEqual(start.json, { reason: REASON_ORIGIN, serverNow: T });
  }
  assert.equal((await call('/api/state')).json.running, null);

  const ownStart = await call('/api/start', { method: 'POST', headers: { Origin: ownOrigin } });
  assert.equal(ownStart.status, 200);

  const foreignStop = await call('/api/stop', { method: 'POST', ...foreignHeaders });
  assert.equal(foreignStop.status, 403);
  assert.notEqual((await call('/api/state')).json.running, null);

  const plainStop = await call('/api/stop', { method: 'POST' });
  assert.equal(plainStop.status, 200);
});

test('Unknown path gives 404 and wrong method gives 405, both changing nothing', async (t) => {
  const { call } = await startTestServer(t);
  const unknown = await call('/api/reset', { method: 'POST', headers: { Origin: 'http://evil.example' } });
  assert.equal(unknown.status, 404);
  assert.equal(typeof unknown.json.reason, 'string');
  assert.equal(unknown.json.serverNow, T);

  const wrongStart = await call('/api/start');
  assert.equal(wrongStart.status, 405);
  assert.equal(wrongStart.headers.allow, 'POST');
  assert.equal(wrongStart.json.serverNow, T);
  const wrongState = await call('/api/state', { method: 'POST' });
  assert.equal(wrongState.status, 405);
  const wrongPage = await call('/', { method: 'POST' });
  assert.equal(wrongPage.status, 405);
  assert.equal(wrongPage.json, undefined);

  assert.deepEqual((await call('/api/state')).json.running, null);
  assert.deepEqual((await call('/api/state')).json.history, []);
});

test('The page file is served; paths outside public/ and malformed encodings give 404', async (t) => {
  const { call } = await startTestServer(t);
  const page = await call('/?from=test');
  assert.equal(page.status, 200);
  assert.match(page.headers['content-type'], /^text\/html/);
  assert.equal(page.text, PAGE_TEXT);
  assert.equal((await call('/index.html')).status, 200);

  for (const badPath of [
    '/../secret.txt',
    '/%2e%2e/secret.txt',
    '/..%2Fsecret.txt',
    '/%E0%A4%A',
    '/missing.js',
    '/api',
    '/%00'
  ]) {
    const reply = await call(badPath);
    assert.equal(reply.status, 404, badPath);
    assert.match(reply.headers['content-type'], /^text\/plain/, badPath);
    assert.ok(!reply.text.includes('outside public'), badPath);
  }
});

test('A request body with a start time is ignored', async (t) => {
  const { call } = await startTestServer(t);
  const reply = await call('/api/start', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ startedAt: 42 })
  });
  assert.equal(reply.status, 200);
  assert.equal(reply.json.running.startedAt, T);
});

test('A store that fails once gives 500 and one error line; the next request succeeds', async (t) => {
  const folder = makeTempFolder(t, 'task-timer-flaky-');
  const realStore = openStore(path.join(folder, 'timer.db'));
  t.after(() => realStore.close());
  let shouldFail = true;
  const flakyStore = {
    getState: () => realStore.getState(),
    start(at) {
      if (shouldFail) {
        shouldFail = false;
        throw new Error('disk I/O error\nsecond line');
      }
      return realStore.start(at);
    },
    stop: (at) => realStore.stop(at),
    close: () => realStore.close()
  };
  const { call, errorLines } = await startTestServer(t, { store: flakyStore });

  const failed = await call('/api/start', { method: 'POST' });
  assert.equal(failed.status, 500);
  assert.deepEqual(failed.json, { reason: REASON_DATABASE, serverNow: T });
  assert.deepEqual(errorLines, ['Task Timer error: POST /api/start: disk I/O error second line']);
  assert.equal((await call('/api/state')).json.running, null);

  const retried = await call('/api/start', { method: 'POST' });
  assert.equal(retried.status, 200);
  assert.equal(errorLines.length, 1);
});

test('Ordinary requests, including rejections, print nothing', async (t) => {
  const { call, errorLines } = await startTestServer(t);
  await call('/api/state');
  await call('/api/start', { method: 'POST' });
  await call('/api/start', { method: 'POST' });
  await call('/api/start', { method: 'POST', headers: { Origin: 'http://evil.example' } });
  await call('/api/stop', { method: 'POST' });
  await call('/api/stop', { method: 'POST' });
  await call('/api/nothing');
  await call('/api/state', { method: 'DELETE' });
  await call('/');
  await call('/missing.css');
  assert.deepEqual(errorLines, []);
});

test('close() can be called twice and leaves the store closed', async (t) => {
  const { running } = await startTestServer(t);
  await Promise.all([running.close(), running.close()]);
  assert.equal(running.server.listening, false);
});

test('readSettings: defaults, bad PORT, and TASK_TIMER_DB inside and outside the folder', () => {
  const cwd = path.resolve('/work/project');

  assert.deepEqual(readSettings({}, cwd), {
    port: DEFAULT_PORT,
    dbPath: path.join(cwd, 'data', 'task-timer.db')
  });
  assert.equal(readSettings({ PORT: '8080' }, cwd).port, 8080);
  assert.equal(readSettings({ PORT: '65535' }, cwd).port, 65535);

  for (const badPort of ['abc', '0', '65536', '30.5', '-1', '', ' 3000']) {
    assert.throws(
      () => readSettings({ PORT: badPort }, cwd),
      (error) => error instanceof StartupError && error.subject === `port ${badPort}`,
      badPort
    );
  }

  assert.equal(
    readSettings({ TASK_TIMER_DB: 'other/timer.db' }, cwd).dbPath,
    path.join(cwd, 'other', 'timer.db')
  );
  assert.equal(
    readSettings({ TASK_TIMER_DB: path.join(cwd, 'abs.db') }, cwd).dbPath,
    path.join(cwd, 'abs.db')
  );
  assert.equal(readSettings({ TASK_TIMER_DB: '..data.db' }, cwd).dbPath, path.join(cwd, '..data.db'));

  for (const outside of ['../elsewhere.db', '../project-other/timer.db', '/tmp/timer.db', '.']) {
    assert.throws(
      () => readSettings({ TASK_TIMER_DB: outside }, cwd),
      (error) => error instanceof StartupError && error.reason === 'outside the project folder',
      outside
    );
  }
});
