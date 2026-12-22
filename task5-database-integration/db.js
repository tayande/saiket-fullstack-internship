// Database connection: every file that needs the database imports this pool.
require("dotenv").config({ quiet: true }); // read DATABASE_URL from the .env file
const { Pool } = require("pg");

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is missing. Copy .env.example to .env and add your database address.");
  process.exit(1);
}

// A POOL keeps a few connections open and reuses them, which is faster
// than opening a new connection for every request.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;
