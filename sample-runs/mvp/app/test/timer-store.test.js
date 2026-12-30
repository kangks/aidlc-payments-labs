// Tests for TimerStore. Each test uses its own database in the system
// temporary directory and removes it afterwards (AC2.1.3, BR5.3).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { openStore, ALREADY_RUNNING, NOT_RUNNING } from '../src/timer-store.js';

const T = 1_767_000_000_000;

function makeTempFolder(t) {
  const folder = mkdtempSync(path.join(os.tmpdir(), 'task-timer-store-'));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  return folder;
}

function openTempStore(t) {
  const dbPath = path.join(makeTempFolder(t), 'timer.db');
  const store = openStore(dbPath);
  t.after(() => store.close());
  return { store, dbPath };
}

test('Start when idle records startedAt = now', (t) => {
  const { store } = openTempStore(t);
  const result = store.start(T);
  assert.equal(result.ok, true);
  assert.equal(result.state.running.startedAt, T);
  assert.equal(typeof result.state.running.id, 'number');
  assert.deepEqual(result.state.history, []);
});

test('Start while running is rejected and changes nothing', (t) => {
  const { store } = openTempStore(t);
  store.start(T);
  const before = store.getState();
  const result = store.start(T + 1000);
  assert.equal(result.ok, false);
  assert.equal(result.reason, ALREADY_RUNNING);
  assert.deepEqual(result.state, before);
  assert.deepEqual(store.getState(), before);
});

test('Stop at T plus 5,000 gives stop T plus 5,000 and duration 5,000', (t) => {
  const { store } = openTempStore(t);
  store.start(T);
  const result = store.stop(T + 5000);
  assert.equal(result.ok, true);
  assert.equal(result.state.running, null);
  assert.equal(result.state.history.length, 1);
  const [session] = result.state.history;
  assert.equal(session.startedAt, T);
  assert.equal(session.stoppedAt, T + 5000);
  assert.equal(session.durationMs, 5000);
});

test('Stop when idle is rejected and changes nothing', (t) => {
  const { store } = openTempStore(t);
  store.start(T);
  store.stop(T + 10);
  const before = store.getState();
  const result = store.stop(T + 20);
  assert.equal(result.ok, false);
  assert.equal(result.reason, NOT_RUNNING);
  assert.deepEqual(result.state, before);
  assert.deepEqual(store.getState(), before);
});

test('Stop with a clock earlier than the start gives stop = start and duration 0', (t) => {
  const { store } = openTempStore(t);
  store.start(T);
  const result = store.stop(T - 60_000);
  assert.equal(result.ok, true);
  const [session] = result.state.history;
  assert.equal(session.stoppedAt, T);
  assert.equal(session.durationMs, 0);
});

test('History is newest start first, higher id first on a tie', (t) => {
  const { store } = openTempStore(t);
  store.start(100);
  store.stop(150);
  store.start(200);
  store.stop(250);
  store.start(200);
  store.stop(300);
  const { history } = store.getState();
  assert.deepEqual(
    history.map((session) => [session.startedAt, session.id]),
    [[200, 3], [200, 2], [100, 1]]
  );
});

test('A running session is not in the history; an empty store gives an empty list', (t) => {
  const { store } = openTempStore(t);
  assert.deepEqual(store.getState(), { running: null, history: [] });
  store.start(T);
  store.stop(T + 1000);
  store.start(T + 2000);
  const state = store.getState();
  assert.equal(state.running.startedAt, T + 2000);
  assert.equal(state.history.length, 1);
  assert.ok(state.history.every((session) => session.id !== state.running.id));
});

test('Reopening the same file returns completed and running sessions unchanged', (t) => {
  const { store, dbPath } = openTempStore(t);
  store.start(T);
  store.stop(T + 1000);
  store.start(T + 2000);
  store.stop(T + 4000);
  store.start(T + 5000);
  const before = store.getState();
  store.close();

  const reopened = openStore(dbPath);
  t.after(() => reopened.close());
  assert.deepEqual(reopened.getState(), before);
  const result = reopened.stop(T + 9000);
  assert.equal(result.state.history[0].durationMs, 4000);
});

test('A missing folder is created; a file that is not SQLite fails to open', (t) => {
  const folder = makeTempFolder(t);
  const nestedPath = path.join(folder, 'missing', 'deeper', 'timer.db');
  const store = openStore(nestedPath);
  t.after(() => store.close());
  assert.ok(existsSync(nestedPath));
  assert.deepEqual(store.getState(), { running: null, history: [] });

  const notSqlitePath = path.join(folder, 'not-sqlite.db');
  writeFileSync(notSqlitePath, 'this is plain text, not a SQLite database\n'.repeat(20));
  assert.throws(() => openStore(notSqlitePath), /cannot open the database/);
});

test('An error inside a transaction rolls back and the store stays usable', (t) => {
  const { store } = openTempStore(t);
  assert.throws(() => store.start(null));
  assert.deepEqual(store.getState(), { running: null, history: [] });
  const result = store.start(T);
  assert.equal(result.ok, true);
});
