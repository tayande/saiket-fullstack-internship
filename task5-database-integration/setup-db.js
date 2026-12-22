// Run with: npm run db:setup
// Reads schema.sql and runs it on the database: creates the users table and sample users.
const fs = require("fs");
const path = require("path");
const pool = require("./db");

async function setup() {
  const sql = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");

  try {
    await pool.query(sql);
    const result = await pool.query("SELECT COUNT(*) FROM users");
    console.log(`Database ready: the users table has ${result.rows[0].count} user(s).`);
  } catch (err) {
    console.error("Database setup failed:", err.message);
    process.exitCode = 1;
  } finally {
    await pool.end(); // close the connections so the script can finish
  }
}

setup();
