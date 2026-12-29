#!/bin/sh
# Stop/go check for the payments security lab. Run from the folder that holds the manual.
PIN=a2e42f9782d5ee1d71f209ebcaf6c9e649d581a0
bad=0
ok()   { echo "ok    $1"; }
warn() { echo "WARN  $1"; }
stop() { echo "STOP  $1"; bad=1; }
free_kb() { df -Pk "${TMPDIR:-/tmp}" | awk 'NR==2 {print $4}'; }
for t in git curl lsof python3 kiro-cli aidlc; do
  command -v "$t" >/dev/null 2>&1 && ok "$t found" || stop "$t is not on PATH"
done
if command -v uv >/dev/null 2>&1; then ok "uv found; it will provide Python 3.12"
elif command -v python3.12 >/dev/null 2>&1; then ok "$(python3.12 --version)"
else stop "install uv, or Python 3.12 (other versions are not supported)"; fi
v=$(aidlc --version 2>/dev/null | sed -n 's/^aidlc \([0-9.]*\).*/\1/p')
case $v in
  2.11.4) ok "aidlc $v" ;;
  "") stop "aidlc did not report a version" ;;
  *) warn "aidlc $v found; this lab was run on 2.11.4, so prompts may differ" ;;
esac
k=$(kiro-cli --version 2>/dev/null | sed -n 's/^kiro-cli //p')
case $k in
  3.14.0) ok "kiro-cli $k" ;;
  3.*) warn "kiro-cli $k found; the full run used 3.14.0" ;;
  *) stop "Kiro CLI 3 is required; found: ${k:-none}" ;;
esac
if kiro-cli whoami >/dev/null 2>&1; then
  ok "Kiro is signed in"
  kiro-cli chat --v3 --list-models --format plain 2>/dev/null | grep -q 'claude-opus-5\.5 ' \
    && ok "claude-opus-5.5 is available" || stop "claude-opus-5.5 is not in your model list"
else
  stop "Kiro is not signed in; run kiro-cli login"
fi
if [ ! -f workshop-runs/fixtures/vuln-bank/ownership.check.py ]; then
  stop "run this from the folder that holds the manual"
elif [ ! -f labs/vuln-bank/app.py ]; then
  stop "the app is missing; run: git submodule update --init labs/vuln-bank"
elif [ "$(git -C labs/vuln-bank rev-parse HEAD)" != "$PIN" ]; then
  stop "labs/vuln-bank is not at the lab commit; run: git submodule update --init labs/vuln-bank"
else ok "app found at the lab commit"; fi
[ "$(free_kb)" -gt 1048576 ] && ok "at least 1 GB free" || stop "less than 1 GB free"
live=yes
docker compose version >/dev/null 2>&1 && docker info >/dev/null 2>&1 || { warn "Docker is not running"; live=no; }
[ "$(free_kb)" -gt 4194304 ] || { warn "less than 4 GB free"; live=no; }
for p in 8101 8102; do
  lsof -nP -iTCP:$p -sTCP:LISTEN >/dev/null 2>&1 && { warn "port $p is in use"; live=no; }
done
[ "$live" = yes ] && ok "live run available" || warn "live run unavailable; use the Python checks and skip the blocks marked Live"
[ "$bad" = 0 ] && { echo "GO: preflight passed"; exit 0; }
echo "STOP: fix every STOP line, then run this again"
exit 1
