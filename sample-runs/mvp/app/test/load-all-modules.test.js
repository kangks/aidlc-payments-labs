// Imports every module in src/ so each one is counted in coverage (AC2.1.2, BR5.2).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';

const srcUrl = new URL('../src/', import.meta.url);

test('every module in src/ loads', async () => {
  const moduleFiles = readdirSync(srcUrl).filter((name) => name.endsWith('.js'));
  assert.ok(moduleFiles.length > 0, 'src/ holds no modules');
  for (const fileName of moduleFiles) {
    const loaded = await import(new URL(fileName, srcUrl).href);
    assert.equal(typeof loaded, 'object', `${fileName} did not load`);
  }
});
