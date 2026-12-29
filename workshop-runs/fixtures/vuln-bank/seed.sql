-- Synthetic data only. Safe to run twice. Merchants are found by email, never by a fixed ID.
INSERT INTO users (username, password, account_number, balance)
VALUES ('lab-cardholder', 'not-a-real-password', 'LAB0000001', 1000)
ON CONFLICT (username) DO NOTHING;

INSERT INTO virtual_cards (user_id, card_number, cvv, expiry_date, current_balance)
SELECT id, '4111111111111111', '123', '12/28', 500 FROM users WHERE username = 'lab-cardholder'
ON CONFLICT (card_number) DO NOTHING;

INSERT INTO merchant_payments
  (merchant_id, card_id, amount, currency, status, merchant_order_id, authorization_code)
SELECT m.id, c.id, v.amount, 'USD', 'completed', v.order_id, v.auth_code
FROM (VALUES ('bookstore@vulnbank.org', 10.00, 'ORDER-A', 'AUTH-LAB-A'),
             ('pwnshop@vulnbank.org',   20.00, 'ORDER-B', 'AUTH-LAB-B'))
     AS v(email, amount, order_id, auth_code)
JOIN merchants m ON m.email = v.email
JOIN virtual_cards c ON c.card_number = '4111111111111111'
WHERE NOT EXISTS (SELECT 1 FROM merchant_payments p WHERE p.merchant_order_id = v.order_id);
