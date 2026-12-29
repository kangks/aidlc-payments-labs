"""Independent ownership checks. Usage: LAB_APP_DIR=<checkout> python ownership.check.py -v
No database or network: a two-merchant in-memory store replaces execute_query."""
import os
import re
import sys
import unittest
from datetime import datetime
from unittest.mock import patch

sys.path.insert(0, os.environ["LAB_APP_DIR"])
os.chdir(os.environ["LAB_APP_DIR"])
import database
database.init_connection_pool = lambda *a, **k: None
import app as app_module
import merchant_payments as mp

NOW = datetime(2026, 1, 1)
MERCHANTS = {1: "key_a", 2: "key_b"}
PAYMENTS = [(1, 1, "ORDER-A"), (2, 2, "ORDER-B")]
PAN = "4111111111111111"

def merchant(i):
    return (i, f"Shop {i}", f"shop{i}@example.invalid", MERCHANTS[i], True, NOW)

def fake_query(query, params=None, fetch=True):
    q = " ".join(query.split())
    if "FROM merchants" in q:
        k = re.search(r"WHERE api_key = '([^']*)'", q)
        if k:
            return [merchant(i) for i, v in MERCHANTS.items() if v == k.group(1)]
        i = int(re.search(r"WHERE id = (\d+)", q).group(1))
        return [merchant(i)] if i in MERCHANTS else []
    if "FROM merchant_payments mp" in q:
        def num(col):
            m = re.search(re.escape(col) + r" = (\d+|%s)", q)
            if not m: return None
            return int(m.group(1)) if m.group(1) != "%s" else int(params[0])
        pid, mid = num("mp.id"), num("mp.merchant_id")
        rows = [p for p in PAYMENTS if (pid is None or p[0] == pid) and (mid is None or p[1] == mid)]
        if pid is not None:
            return [(p[0], p[1], f"Shop {p[1]}", "e", 1, PAN, "123", 10, "USD", "completed", p[2], "AUTH", None, NOW) for p in rows]
        return [(p[0], p[1], f"Shop {p[1]}", 1, PAN, 10, "USD", "completed", p[2], "AUTH", None, NOW) for p in rows]
    raise AssertionError("Unhandled query: " + q)

class Ownership(unittest.TestCase):
    def setUp(self):
        p = patch.object(mp, "execute_query", side_effect=fake_query); p.start(); self.addCleanup(p.stop)
        self.c = app_module.app.test_client()
    def key(self, i): return {"X-Merchant-Api-Key": MERCHANTS[i]}
    def jwt(self, i): return {"Authorization": "Bearer " + mp.generate_merchant_token(merchant(i))}
    def get(self, path, headers=None): return self.c.get("/api/v1/payments" + path, headers=headers or {})
    def own(self, r, order):
        self.assertEqual(r.status_code, 200)
        self.assertEqual([p["merchant_order_id"] for p in r.get_json()["payments"]], [order])
    def denied(self, r, order):
        self.assertEqual(r.status_code, 403)
        self.assertEqual(r.get_json(), {"status": "error", "message": "Forbidden"})
        for s in (order, PAN, "AUTH"): self.assertNotIn(s, r.get_data(as_text=True))

    def test_deny_1_a_reads_b(self): self.denied(self.get("/merchant_id/2", self.key(1)), "ORDER-B")
    def test_deny_2_b_reads_a(self): self.denied(self.get("/merchant_id/1", self.key(2)), "ORDER-A")
    def test_deny_3_a_reads_b_with_jwt(self): self.denied(self.get("/merchant_id/2", self.jwt(1)), "ORDER-B")
    def test_deny_4_unknown_id_looks_the_same(self):
        known, unknown = self.get("/merchant_id/2", self.key(1)), self.get("/merchant_id/999", self.key(1))
        self.assertEqual((unknown.status_code, unknown.data), (403, known.data))
    def test_keep_1_a_reads_own(self): self.own(self.get("/merchant_id/1", self.key(1)), "ORDER-A")
    def test_keep_2_b_reads_own(self): self.own(self.get("/merchant_id/2", self.key(2)), "ORDER-B")
    def test_keep_3_a_reads_own_with_jwt(self): self.own(self.get("/merchant_id/1", self.jwt(1)), "ORDER-A")
    def test_keep_4_no_credentials(self): self.assertEqual(self.get("/merchant_id/1").status_code, 401)
    def test_keep_5_plain_list_is_own_only(self): self.own(self.get("", self.key(1)), "ORDER-A")
    def test_keep_6_other_payment_by_id(self): self.assertEqual(self.get("/2", self.key(1)).status_code, 404)

if __name__ == "__main__":
    unittest.main()
