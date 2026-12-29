#!/bin/sh
# Local stand-in for a hosted CI job. Checks the committed revision in a clean
# clone, so uncommitted or forgotten files cannot make it pass. Needs no remote.
set -eu
root=$(git rev-parse --show-toplevel)
cd "$root"
for path in package.json src public test ci .github .gitignore; do
  if [ -n "$(git status --porcelain -- "$path")" ]; then
    echo "LOCAL CI STOP: commit $path first (git status shows uncommitted work)." >&2
    exit 1
  fi
done
revision=$(git rev-parse HEAD)
work=$(mktemp -d "${TMPDIR:-/tmp}/task-timer-ci.XXXXXX")
trap 'rm -rf "$work"' EXIT
git clone --quiet --no-hardlinks "$root" "$work/repo"
cd "$work/repo"
if npm run verify; then
  echo "LOCAL CI PASS $revision"
else
  echo "LOCAL CI FAIL $revision" >&2
  exit 1
fi
