-- TradeNova Database Schema

CREATE TABLE IF NOT EXISTS users (
    id          SERIAL PRIMARY KEY,
    wallet      VARCHAR(64) UNIQUE NOT NULL,
    reputation_score INTEGER NOT NULL DEFAULT 100,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS invoices (
    id              SERIAL PRIMARY KEY,
    issuer_wallet   VARCHAR(64) NOT NULL,
    investor_wallet VARCHAR(64),
    amount          NUMERIC(18, 2) NOT NULL,
    due_date        DATE NOT NULL,
    description     TEXT NOT NULL DEFAULT '',
    status          VARCHAR(16) NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending','funded','paid','defaulted')),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS escrows (
    id              SERIAL PRIMARY KEY,
    invoice_id      INTEGER NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
    investor_wallet VARCHAR(64) NOT NULL,
    amount          NUMERIC(18, 2) NOT NULL,
    status          VARCHAR(16) NOT NULL DEFAULT 'locked'
                        CHECK (status IN ('locked','released','refunded')),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transactions (
    id          SERIAL PRIMARY KEY,
    type        VARCHAR(32) NOT NULL,
    wallet      VARCHAR(64) NOT NULL,
    invoice_id  INTEGER REFERENCES invoices(id),
    amount      NUMERIC(18, 2),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(status);
CREATE INDEX IF NOT EXISTS idx_invoices_issuer ON invoices(issuer_wallet);
CREATE INDEX IF NOT EXISTS idx_escrows_invoice ON escrows(invoice_id);
CREATE INDEX IF NOT EXISTS idx_transactions_wallet ON transactions(wallet);
