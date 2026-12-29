"""Check the running app over HTTP: python3 live-check.py PORT vulnerable|fixed
Standard library only. Card numbers and API keys are masked in the output."""
import json
import re
import sys
import urllib.error
import urllib.request

port, mode = int(sys.argv[1]), sys.argv[2]
assert mode in ("vulnerable", "fixed"), "mode must be vulnerable or fixed"
BASE = f"http://127.0.0.1:{port}/api/v1"
FORBIDDEN = {"status": "error", "message": "Forbidden"}
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
failures = 0


def call(path, headers=None, body=None):
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(BASE + path, data=data,
                                 headers={"Content-Type": "application/json", **(headers or {})})
    try:
        with opener.open(req, timeout=10) as r:
            return r.status, r.read().decode()
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()


def mask(text):
    text = re.sub(r"\b\d{12}(\d{4})\b", r"************\1", text)
    return re.sub(r"vk_[0-9a-f]+", "vk_<masked>", text)


def orders(body):
    return [p["merchant_order_id"] for p in json.loads(body).get("payments", [])]


def check(name, ok, status, body):
    global failures
    failures += not ok
    print(f"{'PASS' if ok else 'FAIL'}  {name}: HTTP {status}")
    if not ok:
        print("      " + mask(body)[:400])


def login(email, password):
    status, body = call("/merchants/login", body={"email": email, "password": password})
    assert status == 200, f"login failed for {email}: HTTP {status}"
    d = json.loads(body)
    return d["merchant"]["id"], {"X-Merchant-Api-Key": d["api_key"]}, {"Authorization": "Bearer " + d["token"]}


# These logins are the fake accounts that upstream ships.
a_id, a_key, a_jwt = login("bookstore@vulnbank.org", "bookstore123")
b_id, b_key, b_jwt = login("pwnshop@vulnbank.org", "pwnshop123")
print(f"bookstore is merchant {a_id}, pwnshop is merchant {b_id}")
route = "/payments/merchant_id/{}".format

for name, who, mid, order in (("bookstore reads its own payments, API key", a_key, a_id, "ORDER-A"),
                              ("bookstore reads its own payments, token", a_jwt, a_id, "ORDER-A"),
                              ("pwnshop reads its own payments, API key", b_key, b_id, "ORDER-B")):
    s, b = call(route(mid), who)
    check(name, s == 200 and orders(b) == [order], s, b)
s, b = call(route(a_id))
check("no credentials are refused", s == 401, s, b)

for name, who in (("API key", a_key), ("token", a_jwt)):
    s, b = call(route(b_id), who)
    if mode == "vulnerable":
        check(f"LEAK: bookstore reads pwnshop's ORDER-B, {name}", s == 200 and orders(b) == ["ORDER-B"], s, b)
        if name == "API key":
            print("      leaked: " + mask(json.dumps(json.loads(b)["payments"][0])))
    else:
        check(f"bookstore is refused pwnshop's payments, {name}", s == 403 and json.loads(b) == FORBIDDEN, s, b)
        s2, b2 = call(route(999999), who)
        check(f"an unknown ID looks identical, {name}", (s2, b2) == (s, b), s2, b2)

print(f"{'FAIL' if failures else 'PASS'}: {mode} behaviour on port {port}")
sys.exit(1 if failures else 0)
