#!/bin/sh
# Stop/go check for the Security Patch lab. Run from the folder that holds the manual.
bad=0
ok()   { echo "ok    $1"; }
warn() { echo "WARN  $1"; }
stop() { echo "STOP  $1"; bad=1; }
for t in node npm git curl lsof kiro-cli aidlc; do
  command -v "$t" >/dev/null 2>&1 && ok "$t found" || stop "$t is not on PATH"
done
node -e 'process.exit(+process.versions.node.split(".")[0] >= 24 ? 0 : 1)' 2>/dev/null \
  && ok "node $(node --version)" || stop "Node.js 24 or later is required"
[ -n "$(git --version 2>/dev/null)" ] && ok "$(git --version) (need 2.28 or later)"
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
for p in 3100 3101; do
  lsof -nP -iTCP:$p -sTCP:LISTEN >/dev/null 2>&1 && stop "port $p is in use" || ok "port $p is free"
done
[ "$(df -Pk "${TMPDIR:-/tmp}" | awk 'NR==2 {print $4}')" -gt 1048576 ] \
  && ok "at least 1 GB free for temporary files" || stop "less than 1 GB free for temporary files"
[ -f workshop-runs/fixtures/security-patch/npm-lock.fixture.json ] \
  && ok "lab files found" || stop "run this from the folder that holds the manual"
[ "$bad" = 0 ] && { echo "GO: preflight passed"; exit 0; }
echo "STOP: fix every STOP line, then run this again"
exit 1
