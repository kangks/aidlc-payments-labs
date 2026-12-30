// CiLocalCheck (`npm run ci:local`): verifies the committed revision in a clean
// clone. It refuses when files outside aidlc/ and .kiro/ are uncommitted,
// clones HEAD into a new folder in the system temporary directory, runs
// `npm run verify` there, removes the folder afterwards (also on failure,
// crash, Ctrl+C or SIGTERM) and exits with verify's result.
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_DIR = fileURLToPath(new URL('..', import.meta.url));
const IGNORED_PREFIXES = ['aidlc/', '.kiro/'];
const SIGNAL_EXIT_CODES = { SIGINT: 130, SIGTERM: 143 };

function fail(message) {
  process.stderr.write(`ci:local: ${message}\n`);
  process.exit(1);
}

function runGit(args, cwd = PROJECT_DIR) {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8' });
  if (result.error) {
    fail(`git could not be run: ${result.error.message}`);
  }
  return result;
}

function readHeadCommit() {
  if (runGit(['rev-parse', '--is-inside-work-tree']).status !== 0) {
    fail('this folder is not a git repository.');
  }
  const head = runGit(['rev-parse', '--verify', '--quiet', 'HEAD^{commit}']);
  if (head.status !== 0) {
    fail('the repository has no commit yet.');
  }
  return head.stdout.trim();
}

// Paths git reports as changed, staged, deleted or new (and not ignored),
// leaving out AI-DLC's own records under aidlc/ and .kiro/.
function listUncommittedPaths() {
  const status = runGit(['status', '--porcelain=v1', '-z', '--untracked-files=all']);
  if (status.status !== 0) {
    fail(`git status failed: ${status.stderr.trim()}`);
  }
  const entries = status.stdout.split('\0').filter(Boolean);
  const paths = [];
  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index];
    const code = entry.slice(0, 2);
    paths.push(entry.slice(3));
    if (code.includes('R') || code.includes('C')) {
      index += 1;
    }
  }
  return paths.filter((filePath) => !IGNORED_PREFIXES.some((prefix) => filePath.startsWith(prefix)));
}

function cloneCommit(commit, cloneDir) {
  const clone = runGit(['clone', '--quiet', '--no-hardlinks', PROJECT_DIR, cloneDir], os.tmpdir());
  if (clone.status !== 0) {
    throw new Error(`git clone failed: ${clone.stderr.trim()}`);
  }
  const checkout = runGit(['checkout', '--quiet', '--detach', commit], cloneDir);
  if (checkout.status !== 0) {
    throw new Error(`git checkout failed: ${checkout.stderr.trim()}`);
  }
}

function runVerify(cloneDir) {
  return new Promise((resolve) => {
    const child = spawn('npm', ['run', 'verify'], { cwd: cloneDir, stdio: 'inherit' });
    const forward = (signal) => {
      child.kill(signal);
    };
    process.on('SIGINT', forward);
    process.on('SIGTERM', forward);
    child.on('error', (error) => {
      process.stderr.write(`ci:local: npm could not be run: ${error.message}\n`);
      resolve(1);
    });
    child.on('exit', (code, signal) => {
      process.off('SIGINT', forward);
      process.off('SIGTERM', forward);
      resolve(code ?? SIGNAL_EXIT_CODES[signal] ?? 1);
    });
  });
}

async function main() {
  const commit = readHeadCommit();
  const uncommitted = listUncommittedPaths();
  if (uncommitted.length > 0) {
    process.stderr.write('ci:local: npm run ci:local will not run until these files are committed:\n');
    for (const filePath of uncommitted) {
      process.stderr.write(`${filePath}\n`);
    }
    process.exit(1);
  }

  const cloneDir = mkdtempSync(path.join(os.tmpdir(), 'task-timer-ci-'));
  const removeClone = () => rmSync(cloneDir, { recursive: true, force: true });
  process.on('exit', removeClone);
  let exitCode = 1;
  try {
    cloneCommit(commit, cloneDir);
    process.stdout.write(`ci:local: verifying commit ${commit} in a clean clone\n`);
    exitCode = await runVerify(cloneDir);
  } catch (error) {
    process.stderr.write(`ci:local: ${error.message}\n`);
    exitCode = 1;
  } finally {
    removeClone();
  }
  process.stdout.write(`ci:local: ${exitCode === 0 ? 'passed' : `failed with exit code ${exitCode}`}\n`);
  process.exit(exitCode);
}

main();
