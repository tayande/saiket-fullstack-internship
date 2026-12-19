// All the /api/users routes: Create, Read, Update and Delete (CRUD).
const express = require("express");
const validateUser = require("../utils/validateUser");

const router = express.Router();

// DATA: for now, users are kept in this array in the server's memory.
// They reset whenever the server restarts. Task 5 moves them into a database.
let users = [
  { id: 1, name: "Amaka Obi", email: "amaka.obi@example.com", age: 29 },
  { id: 2, name: "Tunde Bello", email: "tunde.bello@example.com", age: 34 },
];
let nextId = 3; // the id the next new user will get

// ---------- Helpers ----------

// Turn the :id in the URL (always text) into a number; null if it isn't a whole number
function parseId(text) {
  const id = Number(text);
  return Number.isInteger(id) ? id : null;
}

// Is this email already used by a different user? (capital letters don't matter)
function emailTaken(email, ignoreId) {
  return users.some(
    (user) => user.email.toLowerCase() === email.toLowerCase() && user.id !== ignoreId
  );
}

// ---------- READ: GET /api/users ----------
// Returns every user
router.get("/", (req, res) => {
  res.status(200).json(users);
});

// ---------- READ: GET /api/users/:id ----------
// Returns one user, or 404 if no user has that id
router.get("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "The user id must be a whole number" });
  }

  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  res.status(200).json(user);
});

// ---------- CREATE: POST /api/users ----------
// Body: { "name": "...", "email": "...", "age": 25 }
router.post("/", (req, res) => {
  const data = req.body || {};

  const errors = validateUser(data);
  if (errors.length > 0) {
    return res.status(400).json({ errors: errors });
  }

  if (emailTaken(data.email.trim(), null)) {
    return res.status(409).json({ error: "This email is already used by another user" });
  }

  const newUser = {
    id: nextId,
    name: data.name.trim(),
    email: data.email.trim(),
    age: data.age,
  };
  nextId = nextId + 1;
  users.push(newUser);

  // 201 Created: send back the new user, including its id
  res.status(201).json(newUser);
});

// ---------- UPDATE: PUT /api/users/:id ----------
// Body: the full user { "name": "...", "email": "...", "age": 25 }
router.put("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "The user id must be a whole number" });
  }

  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  const data = req.body || {};
  const errors = validateUser(data);
  if (errors.length > 0) {
    return res.status(400).json({ errors: errors });
  }

  if (emailTaken(data.email.trim(), id)) {
    return res.status(409).json({ error: "This email is already used by another user" });
  }

  // Change the existing user's details
  user.name = data.name.trim();
  user.email = data.email.trim();
  user.age = data.age;

  res.status(200).json(user);
});

// ---------- DELETE: DELETE /api/users/:id ----------
router.delete("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "The user id must be a whole number" });
  }

  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  // Keep every user except the one being deleted
  users = users.filter((u) => u.id !== id);

  res.status(200).json({ message: `User ${id} deleted`, user: user });
});

module.exports = router;
