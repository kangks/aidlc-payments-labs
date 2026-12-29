#!/bin/sh
# Start one checkout, smoke-test it, stop it.
#   sh run-smoke.sh CHECKOUT_DIR PORT hardened|baseline
# Refuses a busy port: this app prints "Status lab at ..." and exits 0 even
# when the port is taken, so curl could silently test another server.
dir=${1:?usage: run-smoke.sh DIR PORT hardened|baseline}
port=${2:?usage: run-smoke.sh DIR PORT hardened|baseline}
mode=${3:?usage: run-smoke.sh DIR PORT hardened|baseline}
here=$(cd "$(dirname "$0")" && pwd)
if lsof -nP -iTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "FAIL: port $port is already in use; stop that program or pick another port"; exit 1
fi
cd "$dir" || exit 1
PORT=$port node server.cjs >/dev/null &
pid=$!
trap 'kill "$pid" 2>/dev/null' EXIT INT TERM
tries=0
until lsof -nP -a -p "$pid" -iTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; do
  tries=$((tries + 1))
  if [ "$tries" -ge 25 ] || ! kill -0 "$pid" 2>/dev/null; then
    echo "FAIL: the app in $dir did not start on port $port"; exit 1
  fi
  sleep 0.2
done
echo "checkout: $dir"
echo "commit:   $(git rev-parse HEAD 2>/dev/null || echo unknown)"
git diff --quiet HEAD -- server.cjs 2>/dev/null && echo "server.cjs matches that commit" || echo "server.cjs has uncommitted changes"
sh "$here/smoke.sh" "$port" "$mode"
