// Unit tests: the timer rules against an in-memory database, no HTTP.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openTimerStore } from '../src/timer-store.js';

function memoryStore(t, clock = { now: 1000 }) {
  const store = openTimerStore(':memory:', () => clock.now);
  t.after(() => store.close());
  return { store, clock };
}

test('unit: a new store is idle with empty history', t => {
  const { store } = memoryStore(t);
  assert.equal(store.active(), null);
  assert.deepEqual(store.history(), []);
});

test('unit: start records the server time', t => {
  const { store } = memoryStore(t);
  assert.equal(store.start().startMs, 1000);
  assert.equal(store.active().startMs, 1000);
});

test('unit: a second start is rejected and keeps the first session', t => {
  const { store, clock } = memoryStore(t);
  const first = store.start();
  clock.now = 2000;
  assert.equal(store.start(), null);
  assert.deepEqual({ ...store.active() }, { ...first });
});

test('unit: stop when idle is rejected and writes nothing', t => {
  const { store } = memoryStore(t);
  assert.equal(store.stop(), null);
  assert.deepEqual(store.history(), []);
});

test('unit: stop never records an end before the start', t => {
  const { store, clock } = memoryStore(t);
  store.start();
  clock.now = 500;
  assert.equal(store.stop().stopMs, 1000);
});

test('unit: history is newest first, with the higher id first on a tie', t => {
  const { store, clock } = memoryStore(t);
  for (const stopAt of [2000, 3000, 3000]) {
    store.start();
    clock.now = stopAt;
    store.stop();
  }
  assert.deepEqual(store.history().map(row => row.id), [3, 2, 1]);
});
