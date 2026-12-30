// TimerStore: keeps the timer's sessions in one SQLite file and applies the
// timer rules (one running session, Start and Stop each in one transaction).
// It is the only module that uses SQLite, and it never reads a clock: every
// time is passed in by the caller.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

export const ALREADY_RUNNING = 'A session is already running.';
export const NOT_RUNNING = 'No session is running.';

const CREATE_TABLE = `
  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    started_at INTEGER NOT NULL,
    stopped_at INTEGER,
    duration_ms INTEGER
  )
`;

function openDatabase(dbPath) {
  let database;
  try {
    mkdirSync(path.dirname(dbPath), { recursive: true });
    database = new DatabaseSync(dbPath);
    database.exec(CREATE_TABLE);
    return database;
  } catch (error) {
    if (database?.isOpen) {
      database.close();
    }
    throw new Error(`cannot open the database: ${error.message}`, { cause: error });
  }
}

function prepareStatements(database) {
  return {
    selectRunning: database.prepare(
      'SELECT id, started_at FROM sessions WHERE stopped_at IS NULL ORDER BY id LIMIT 1'
    ),
    selectHistory: database.prepare(
      'SELECT id, started_at, stopped_at, duration_ms FROM sessions ' +
        'WHERE stopped_at IS NOT NULL ORDER BY started_at DESC, id DESC'
    ),
    insertSession: database.prepare('INSERT INTO sessions (started_at) VALUES (?)'),
    completeSession: database.prepare(
      'UPDATE sessions SET stopped_at = ?, duration_ms = ? WHERE id = ?'
    )
  };
}

function readState(statements) {
  const runningRow = statements.selectRunning.get();
  const running = runningRow ? { id: runningRow.id, startedAt: runningRow.started_at } : null;
  const history = statements.selectHistory.all().map((row) => ({
    id: row.id,
    startedAt: row.started_at,
    stoppedAt: row.stopped_at,
    durationMs: row.duration_ms
  }));
  return { running, history };
}

// Runs change() inside one immediate transaction (the write lock is taken
// before anything is checked). A rejection or any error rolls back, so
// nothing is stored and the connection stays usable.
function inTransaction(database, change) {
  database.exec('BEGIN IMMEDIATE');
  let result;
  try {
    result = change();
  } catch (error) {
    database.exec('ROLLBACK');
    throw error;
  }
  database.exec(result.ok ? 'COMMIT' : 'ROLLBACK');
  return result;
}

export function openStore(dbPath) {
  const database = openDatabase(dbPath);
  const statements = prepareStatements(database);

  function startSession(now) {
    if (statements.selectRunning.get()) {
      return { ok: false, reason: ALREADY_RUNNING };
    }
    statements.insertSession.run(now);
    return { ok: true };
  }

  function stopSession(now) {
    const runningRow = statements.selectRunning.get();
    if (!runningRow) {
      return { ok: false, reason: NOT_RUNNING };
    }
    const stoppedAt = Math.max(now, runningRow.started_at);
    statements.completeSession.run(stoppedAt, stoppedAt - runningRow.started_at, runningRow.id);
    return { ok: true };
  }

  function withState(result) {
    return { ...result, state: readState(statements) };
  }

  return {
    start(now) {
      return withState(inTransaction(database, () => startSession(now)));
    },
    stop(now) {
      return withState(inTransaction(database, () => stopSession(now)));
    },
    getState() {
      return readState(statements);
    },
    close() {
      if (database.isOpen) {
        database.close();
      }
    }
  };
}
