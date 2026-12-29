// Node leaves files that no test loads out of the coverage report. Loading every
// src module here keeps an untested file inside the 80% floor.
import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import { test } from 'node:test';

test('coverage scope: every src module is measured', async () => {
  const source = new URL('../src/', import.meta.url);
  const modules = (await readdir(source, { recursive: true })).filter(name => name.endsWith('.js'));
  assert.ok(modules.length > 0);
  for (const name of modules) await import(new URL(name, source));
});
