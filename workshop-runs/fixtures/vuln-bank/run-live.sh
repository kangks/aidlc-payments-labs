#!/bin/sh
# Build one checkout, check it over HTTP, then always remove its containers, data and image.
#   sh run-live.sh CHECKOUT_DIR PORT vulnerable|fixed
usage='usage: run-live.sh DIR PORT vulnerable|fixed'
dir=${1:?$usage}; port=${2:?$usage}; mode=${3:?$usage}
here=$(cd "$(dirname "$0")" && pwd)
case $mode in vulnerable|fixed) ;; *) echo "$usage"; exit 1 ;; esac
docker info >/dev/null 2>&1 || { echo "FAIL: Docker is not running; use the Python checks"; exit 1; }
if lsof -nP -iTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "FAIL: port $port is already in use; stop that program or pick another port"; exit 1
fi
cd "$dir" || exit 1
export LAB_PORT="$port"
dc() { docker compose -p "lab-vuln-bank-$port" "$@"; }

# Refuse to start anything that could reach beyond this machine.
cfg=$(dc config) || exit 1
ports=$(echo "$cfg" | grep -c 'published:')
local_ports=$(echo "$cfg" | grep -c 'host_ip: 127.0.0.1$')
if [ "$ports" != 1 ] || [ "$local_ports" != 1 ] || echo "$cfg" | grep -Eq 'docker\.sock|type: bind|privileged: true|network_mode: host'; then
  echo "FAIL: docker-compose.yml is not the contained lab version; nothing was started"; exit 1
fi

trap 'dc down -v --rmi local >/dev/null 2>&1; echo "removed containers, data and image for lab-vuln-bank-$port"' EXIT
trap 'exit 1' INT TERM
echo "commit: $(git rev-parse HEAD), $(git diff --quiet HEAD -- merchant_payments.py && echo 'merchant_payments.py unchanged' || echo 'merchant_payments.py has uncommitted changes')"
log=$(mktemp)
dc up -d --build --wait --wait-timeout 240 >"$log" 2>&1 || { tail -20 "$log"; echo "FAIL: the app did not start"; exit 1; }
dc exec -T db psql -q -v ON_ERROR_STOP=1 -U postgres -d vulnerable_bank < "$here/seed.sql" || { echo "FAIL: seed failed"; exit 1; }
echo "published: $(dc ps --format '{{.Service}} {{.Ports}}' | grep 127.0.0.1)"
python3 "$here/live-check.py" "$port" "$mode"
