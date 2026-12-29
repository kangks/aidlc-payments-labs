#!/bin/sh
# Stop/go check for the MVP lab. Read-only: it installs nothing and changes no settings.
# Usage: sh workshop-runs/fixtures/mvp-preflight.sh
# Prints GO and exits 0, or prints STOP with the fix for each failed line and exits 1.
model=${LAB_MODEL:-claude-opus-5.5}
port=${PORT:-3000}
failed=0

ok() { printf 'ok    %s\n' "$1"; }
bad() { printf 'STOP  %s\n      fix: %s\n' "$1" "$2"; failed=1; }

# at_least NAME FOUND MINIMUM FIX
at_least() {
  if [ -z "$2" ]; then bad "$1 is missing or not on this shell's PATH" "$4"; return; fi
  if awk -v have="$2" -v want="$3" 'BEGIN {
    split(have, h, "."); split(want, w, ".")
    for (i = 1; i <= 3; i++) { if (h[i]+0 > w[i]+0) exit 0; if (h[i]+0 < w[i]+0) exit 1 }
    exit 0 }'
  then ok "$1 $2 (need $3 or later)"; else bad "$1 $2 is older than $3" "$4"; fi
}
have() { command -v "$1" >/dev/null 2>&1; }
number() { grep -Eo '[0-9]+\.[0-9]+(\.[0-9]+)?' | head -n 1; }

at_least node "$(node --version 2>/dev/null | number)" 24.0.0 'install Node.js 24 or later: https://nodejs.org/en/download'
at_least npm "$(npm --version 2>/dev/null | number)" 10.0.0 'npm ships with Node.js: reinstall Node.js 24 or later'
at_least git "$(git --version 2>/dev/null | number)" 2.28.0 'install Git 2.28 or later: https://git-scm.com/downloads'
at_least kiro-cli "$(kiro-cli --version 2>/dev/null | number)" 3.5.0 'install Kiro CLI: https://kiro.dev/docs/cli/installation/'
at_least aidlc "$(aidlc --version 2>/dev/null | number)" 2.11.4 'install AI-DLC: https://github.com/awslabs/aidlc-workflows#quick-start'

if ! have node; then
  echo 'skip  node:sqlite and port checks need Node.js'
elif node -e 'const { DatabaseSync } = require("node:sqlite"); new DatabaseSync(":memory:").close()' >/dev/null 2>&1; then
  ok 'node:sqlite opens a database'
else
  bad 'node:sqlite is unavailable' 'use an official Node.js 24 or later build'
fi

if ! have kiro-cli; then
  echo 'skip  sign-in and model checks need Kiro CLI'
elif kiro-cli whoami >/dev/null 2>&1; then
  ok 'Kiro is signed in'
  if kiro-cli chat --v3 --list-models --format plain </dev/null 2>/dev/null | tr -s ' *' '\n' | grep -Fxq "$model"; then
    ok "model $model is available to this account"
  else
    bad "model $model is not listed for this account" 'run: kiro-cli chat --v3 --list-models --format plain   then pick a listed Opus or Sonnet model and rerun with LAB_MODEL=<name>'
  fi
else
  bad 'Kiro is not signed in' 'run: kiro-cli login   (add --use-device-flow if the browser cannot return to the terminal)'
fi

if ! have node; then
  :
elif node -e 'const s = require("node:net").createServer(); s.on("error", () => process.exit(1)); s.listen(Number(process.argv[1]), "127.0.0.1", () => s.close())' "$port" >/dev/null 2>&1; then
  ok "port $port is free on 127.0.0.1"
else
  bad "port $port is in use" 'stop that program, or choose another port and use PORT=<number> npm start later'
fi

if [ "$failed" -eq 0 ]; then echo 'GO'; else echo 'STOP: fix the lines above, then run this check again.'; exit 1; fi
