// Checks package.json: no npm dependencies and Node.js 24 or later (AC2.1.5).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('package.json declares no dependencies or devDependencies', () => {
  assert.equal(packageJson.dependencies, undefined);
  assert.equal(packageJson.devDependencies, undefined);
});

test('package.json requires Node.js 24 or later', () => {
  assert.equal(packageJson.engines?.node, '>=24');
  assert.equal(packageJson.type, 'module');
});
