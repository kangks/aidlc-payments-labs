const express = require('express');

const app = express();
app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  next();
});
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/about', (_req, res) => res.type('html').send('<h1>Merchante status lab</h1>'));

if (require.main === module) {
  const port = Number(process.env.PORT || 3100);
  app.listen(port, '127.0.0.1', () => console.log(`Status lab at http://127.0.0.1:${port}`));
}

module.exports = app;
