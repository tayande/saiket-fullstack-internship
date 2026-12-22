// All the /api/users routes: Create, Read, Update and Delete (CRUD),
// now reading and writing the users table in PostgreSQL with SQL queries.
const express = require("express");
const pool = require("../db");
const validateUser = require("../utils/validateUser");

const router = express.Router();

// PostgreSQL's error code for "this value breaks a UNIQUE rule" (our email rule)
const UNIQUE_VIOLATION = "23505";

// The columns sent back to the client
const COLUMNS = "id, name, email, age, created_at";

// Turn the :id in the URL (always text) into a number; null if it isn't a valid id.
// 2147483647 is the biggest number a PostgreSQL INTEGER column can hold.
function parseId(text) {
  const id = Number(text);
  return Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : null;
}

// ---------- READ: GET /api/users ----------
router.get("/", async (req, res) => {
  const result = await pool.query(`SELECT ${COLUMNS} FROM users ORDER BY id`);
  res.status(200).json(result.rows);
});

// ---------- READ: GET /api/users/:id ----------
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "The user id must be a whole number" });
  }

  // $1 is a placeholder: pg sends the id separately, so it can never change the SQL
  const result = await pool.query(`SELECT ${COLUMNS} FROM users WHERE id = $1`, [id]);

  if (result.rows.length === 0) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }
  res.status(200).json(result.rows[0]);
});

// ---------- CREATE: POST /api/users ----------
router.post("/", async (req, res) => {
  const data = req.body || {};

  const errors = validateUser(data);
  if (errors.length > 0) {
    return res.status(400).json({ errors: errors });
  }

  try {
    const result = await pool.query(
      `INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING ${COLUMNS}`,
      [data.name.trim(), data.email.trim(), data.age]
    );
    res.status(201).json(result.rows[0]); // RETURNING gives back the new row with its id
  } catch (err) {
    if (err.code === UNIQUE_VIOLATION) {
      return res.status(409).json({ error: "This email is already used by another user" });
    }
    throw err; // any other error goes to the error handler in index.js
  }
});

// ---------- UPDATE: PUT /api/users/:id ----------
router.put("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "The user id must be a whole number" });
  }

  const data = req.body || {};
  const errors = validateUser(data);
  if (errors.length > 0) {
    return res.status(400).json({ errors: errors });
  }

  try {
    const result = await pool.query(
      `UPDATE users SET name = $1, email = $2, age = $3 WHERE id = $4 RETURNING ${COLUMNS}`,
      [data.name.trim(), data.email.trim(), data.age, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: `User with id ${id} not found` });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    if (err.code === UNIQUE_VIOLATION) {
      return res.status(409).json({ error: "This email is already used by another user" });
    }
    throw err;
  }
});

// ---------- DELETE: DELETE /api/users/:id ----------
router.delete("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "The user id must be a whole number" });
  }

  const result = await pool.query(`DELETE FROM users WHERE id = $1 RETURNING ${COLUMNS}`, [id]);

  if (result.rows.length === 0) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }
  res.status(200).json({ message: `User ${id} deleted`, user: result.rows[0] });
});

module.exports = router;
