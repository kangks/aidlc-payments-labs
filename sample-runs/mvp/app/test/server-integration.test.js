// Process tests for TimerServer: `node src/timer-server.js` runs as its own
// process with a new temporary folder as its working folder, so the default
// data/task-timer.db is created there and the project's data/ is never used.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { makeTempFolder, sendRequest, findFreePort } from './helpers.js';

const SERVER_SCRIPT = fileURLToPath(new URL('../src/timer-server.js', import.meta.url));
const OWN_LINE_PATTERN = /^Task Timer /;

function serverEnv(overrides) {
  const env = { ...process.env, ...overrides };
  delete env.NODE_TEST_CONTEXT;
  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined) {
      delete env[key];
    }
  }
  return env;
}

function runServer(cwd, overrides = {}) {
  const child = spawn(process.execPath, [SERVER_SCRIPT], {
    cwd,
    env: serverEnv({ PORT: undefined, TASK_TIMER_DB: undefined, ...overrides }),
    stdio: ['ignore', 'pipe', 'pipe']
  });
  const output = { stdout: '', stderr: '' };
  child.stdout.on('data', (chunk) => {
    output.stdout += chunk;
  });
  child.stderr.on('data', (chunk) => {
    output.stderr += chunk;
  });
  const exited = new Promise((resolve) => {
    child.on('exit', (code, signal) => resolve({ code, signal }));
  });
  return { child, output, exited };
}

function ownLines(text) {
  return text.split('\n').filter((line) => OWN_LINE_PATTERN.test(line));
}

async function waitForListening(server) {
  const deadline = Date.now() + 10_000;
  while (!server.output.stdout.includes('\n')) {
    if (server.child.exitCode !== null || Date.now() > deadline) {
      throw new Error(`server did not start: ${server.output.stderr}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}

async function startListening(t, cwd, overrides = {}) {
  const port = await findFreePort();
  const server = runServer(cwd, { PORT: String(port), ...overrides });
  t.after(() => {
    if (server.child.exitCode === null && server.child.signalCode === null) {
      server.child.kill('SIGKILL');
    }
  });
  await waitForListening(server);
  return { ...server, port };
}

async function stopServer(server) {
  server.child.kill('SIGTERM');
  return server.exited;
}

test('Startup prints exactly one line with the 127.0.0.1 address, and the server answers there', async (t) => {
  const cwd = makeTempFolder(t);
  const server = await startListening(t, cwd);
  assert.equal(server.output.stdout, `Task Timer on http://127.0.0.1:${server.port}\n`);
  const reply = await sendRequest(server.port, '/api/state');
  assert.equal(reply.status, 200);
  const page = await sendRequest(server.port, '/');
  assert.equal(page.status, 200);
  assert.match(page.text, /Task Timer/);
  await stopServer(server);
  assert.deepEqual(ownLines(server.output.stderr), []);
});

test('With no data/ folder the default database is created; TASK_TIMER_DB inside is used', async (t) => {
  const cwd = makeTempFolder(t);
  const server = await startListening(t, cwd);
  assert.ok(existsSync(path.join(cwd, 'data', 'task-timer.db')));
  assert.deepEqual((await sendRequest(server.port, '/api/state')).json.history, []);
  await stopServer(server);

  const other = await startListening(t, cwd, { TASK_TIMER_DB: 'other/place.db' });
  assert.ok(existsSync(path.join(cwd, 'other', 'place.db')));
  await stopServer(other);
});

test('Startup failures print exactly one line and exit non-zero', async (t) => {
  const cwd = makeTempFolder(t);
  writeFileSync(path.join(cwd, 'not-a-database.db'), 'plain text, not SQLite\n'.repeat(20));
  const busy = await startListening(t, cwd);

  const cases = [
    { env: { PORT: String(busy.port) }, mentions: `port ${busy.port}` },
    { env: { PORT: 'abc' }, mentions: 'port abc' },
    { env: { TASK_TIMER_DB: 'not-a-database.db' }, mentions: 'not-a-database.db' },
    { env: { TASK_TIMER_DB: '../outside.db' }, mentions: 'outside the project folder' }
  ];
  for (const { env, mentions } of cases) {
    const failing = runServer(cwd, { PORT: String(await findFreePort()), ...env });
    const { code } = await failing.exited;
    assert.notEqual(code, 0, mentions);
    assert.equal(failing.output.stdout, '', mentions);
    const lines = ownLines(failing.output.stderr);
    assert.equal(lines.length, 1, mentions);
    assert.match(lines[0], /^Task Timer could not start: /);
    assert.ok(lines[0].includes(mentions), lines[0]);
  }
  await stopServer(busy);
});

test('Completed sessions and a running session survive a restart; Stop measures from the start', async (t) => {
  const cwd = makeTempFolder(t);
  const first = await startListening(t, cwd);
  for (let index = 0; index < 2; index += 1) {
    assert.equal((await sendRequest(first.port, '/api/start', { method: 'POST' })).status, 200);
    assert.equal((await sendRequest(first.port, '/api/stop', { method: 'POST' })).status, 200);
  }
  const started = await sendRequest(first.port, '/api/start', { method: 'POST' });
  const before = (await sendRequest(first.port, '/api/state')).json;
  await stopServer(first);

  const second = await startListening(t, cwd);
  const after = (await sendRequest(second.port, '/api/state')).json;
  assert.deepEqual(after.history, before.history);
  assert.equal(after.history.length, 2);
  assert.deepEqual(after.running, started.json.running);

  const stopped = await sendRequest(second.port, '/api/stop', { method: 'POST' });
  const [latest] = stopped.json.history;
  assert.equal(latest.startedAt, started.json.running.startedAt);
  assert.equal(latest.durationMs, latest.stoppedAt - started.json.running.startedAt);
  await stopServer(second);
});

test('SIGTERM ends the server with exit code 0 and the running session stays running', async (t) => {
  const cwd = makeTempFolder(t);
  mkdirSync(path.join(cwd, 'data'));
  const first = await startListening(t, cwd);
  const started = await sendRequest(first.port, '/api/start', { method: 'POST' });
  const { code, signal } = await stopServer(first);
  assert.equal(code, 0);
  assert.equal(signal, null);
  assert.deepEqual(ownLines(first.output.stderr), []);

  const second = await startListening(t, cwd);
  const state = (await sendRequest(second.port, '/api/state')).json;
  assert.deepEqual(state.running, started.json.running);
  const ended = await stopServer(second);
  assert.equal(ended.code, 0);
});
