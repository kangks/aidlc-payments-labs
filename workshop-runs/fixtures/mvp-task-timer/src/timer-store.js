import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

// Owns every timer rule: one active session, server time, newest-first history.
export function openTimerStore(database, now = Date.now) {
  if (database !== ':memory:') mkdirSync(dirname(database), { recursive: true });
  const db = new DatabaseSync(database);
  db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY,
      start_ms INTEGER NOT NULL,
      stop_ms INTEGER
    );
    CREATE UNIQUE INDEX IF NOT EXISTS one_active_session
      ON sessions((1)) WHERE stop_ms IS NULL;
  `);
  const active = db.prepare('SELECT id, start_ms AS startMs FROM sessions WHERE stop_ms IS NULL');
  const history = db.prepare(`
    SELECT id, start_ms AS startMs, stop_ms AS stopMs FROM sessions
    WHERE stop_ms IS NOT NULL ORDER BY stop_ms DESC, id DESC
  `);
  const start = db.prepare(`
    INSERT INTO sessions (start_ms) VALUES (?) ON CONFLICT DO NOTHING
    RETURNING id, start_ms AS startMs
  `);
  const stop = db.prepare(`
    UPDATE sessions SET stop_ms = max(start_ms, ?) WHERE stop_ms IS NULL
    RETURNING id, start_ms AS startMs, stop_ms AS stopMs
  `);
  return {
    active: () => active.get() ?? null,
    history: () => history.all(),
    start: () => start.get(now()) ?? null,
    stop: () => stop.get(now()) ?? null,
    close: () => db.close(),
  };
}
