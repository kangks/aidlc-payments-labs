#!/bin/sh
# Loopback smoke check for the Security Patch lab.
#   sh smoke.sh PORT hardened   expects nosniff and no X-Powered-By everywhere
#   sh smoke.sh PORT baseline   expects the original, unpatched headers
# Prints every response, then PASS or FAIL. Exit status 0 only on PASS.
port=${1:?usage: smoke.sh PORT hardened|baseline}
mode=${2:?usage: smoke.sh PORT hardened|baseline}
case $mode in hardened|baseline) ;; *) echo "unknown mode: $mode" >&2; exit 2 ;; esac
failed=0
problem() { echo "  PROBLEM: $1"; failed=1; }

check() { # path status media-type body(optional)
  echo "--- GET $1 on port $port"
  raw=$(curl -sS -i --max-time 5 "http://127.0.0.1:$port$1") || { problem "no response; is the server running?"; return; }
  raw=$(printf '%s\n' "$raw" | tr -d '\r')
  printf '%s\n' "$raw"
  head=$(printf '%s\n' "$raw" | sed '/^$/q')
  body=$(printf '%s\n' "$raw" | sed '1,/^$/d')
  has() { printf '%s\n' "$head" | grep -qi "$1"; }
  has "^HTTP/1.1 $2 " || problem "expected status $2"
  has "^content-type: $3" || problem "expected media type $3"
  [ -z "$4" ] || [ "$body" = "$4" ] || problem "body changed"
  if [ "$mode" = hardened ]; then
    has '^x-content-type-options: nosniff$' || problem "nosniff missing"
    ! has '^x-powered-by:' || problem "X-Powered-By present"
  else
    has '^x-powered-by: Express$' || problem "baseline should send X-Powered-By: Express"
    # Express already sets nosniff on its own 404 page, so only 200s lack it.
    [ "$2" != 200 ] || ! has '^x-content-type-options:' || problem "baseline 200 should not send nosniff"
  fi
}

check /health 200 'application/json; charset=utf-8' '{"status":"ok"}'
check /about 200 'text/html; charset=utf-8' '<h1>Workshop status lab</h1>'
check /missing 404 'text/html; charset=utf-8' ''
[ "$failed" = 0 ] && { echo "PASS: $mode contract on port $port"; exit 0; }
echo "FAIL: $mode contract on port $port"
exit 1
