// Header-policy check for the Security Patch lab.
//
// Run the same assertions against any checkout of the status app:
//   LAB_APP_DIR=/path/to/checkout node --test header-policy.check.cjs
//
// It never edits the checkout. The /__lab-error route exists only in this
// process, so the default 500 response can be checked too.
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { resolve } = require('node:path');
const { after, before, test } = require('node:test');

if (!process.env.LAB_APP_DIR) throw new Error('Set LAB_APP_DIR to the checkout to test');
process.env.NODE_ENV = 'test'; // keeps the deliberate 500 out of stderr
const app = require(resolve(process.env.LAB_APP_DIR, 'server.cjs'));
app.get('/__lab-error', () => { throw new Error('deliberate lab error'); });

let server;
let base;
before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise((done, fail) => {
  server.close(error => (error ? fail(error) : done()));
}));

const contracts = [
  ['/health', 200, 'application/json; charset=utf-8', '{"status":"ok"}'],
  ['/about', 200, 'text/html; charset=utf-8', '<h1>Workshop status lab</h1>'],
];
for (const [path, status, type, body] of contracts) {
  test(`compatibility: ${path} keeps status, media type and body`, async () => {
    const response = await fetch(base + path);
    assert.equal(response.status, status);
    assert.equal(response.headers.get('content-type'), type);
    assert.equal(await response.text(), body);
  });
}

const policy = [['/health', 200], ['/about', 200], ['/missing', 404], ['/__lab-error', 500]];
for (const [path, status] of policy) {
  test(`nosniff: ${status} ${path}`, async () => {
    const response = await fetch(base + path);
    await response.text();
    assert.equal(response.status, status);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  });
  test(`no X-Powered-By: ${status} ${path}`, async () => {
    const response = await fetch(base + path);
    await response.text();
    assert.equal(response.status, status);
    assert.equal(response.headers.get('x-powered-by'), null);
  });
}
