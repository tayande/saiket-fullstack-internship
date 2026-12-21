-- Creates the users table and adds two sample users.
-- Safe to run more than once: nothing is duplicated.

CREATE TABLE IF NOT EXISTS users (
    id         SERIAL PRIMARY KEY,            -- 1, 2, 3 ... given automatically
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(255) NOT NULL,
    age        INTEGER      NOT NULL CHECK (age BETWEEN 1 AND 120),
    created_at TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- No two users may share an email, whatever the capital letters
CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique ON users (LOWER(email));

-- Sample users (skipped if their emails are already in the table)
INSERT INTO users (name, email, age)
SELECT 'Amaka Obi', 'amaka.obi@example.com', 29
WHERE NOT EXISTS (SELECT 1 FROM users WHERE LOWER(email) = 'amaka.obi@example.com');

INSERT INTO users (name, email, age)
SELECT 'Tunde Bello', 'tunde.bello@example.com', 34
WHERE NOT EXISTS (SELECT 1 FROM users WHERE LOWER(email) = 'tunde.bello@example.com');
