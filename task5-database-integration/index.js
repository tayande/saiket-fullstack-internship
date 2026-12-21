// Entry point: creates the Express app, connects the routes and starts the server.
const express = require("express");
const pool = require("./db");
const usersRouter = require("./routes/users");

const app = express();
const PORT = process.env.PORT || 3000;

// MIDDLEWARE: express.json() reads a JSON request body into req.body
app.use(express.json());

// Simple request logger: prints e.g. "POST /api/users" in the terminal
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Home route: a quick way to check the server is running
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Saiket Users API (PostgreSQL)",
    endpoints: {
      "GET /api/users": "List all users",
      "GET /api/users/:id": "Get one user",
      "POST /api/users": "Create a user",
      "PUT /api/users/:id": "Update a user",
      "DELETE /api/users/:id": "Delete a user",
    },
  });
});

// Every route in routes/users.js starts with /api/users
app.use("/api/users", usersRouter);

// 404: no route matched the request
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

// Error handler: invalid JSON bodies, database problems and other errors end up here.
// (Express 5 sends errors from async routes here automatically.)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "The request body is not valid JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

// Check the database connection first, then start the server
async function start() {
  try {
    await pool.query("SELECT 1");
    console.log("Connected to the database");
  } catch (err) {
    console.error("Could not connect to the database:", err.message);
    console.error("Check DATABASE_URL in your .env file.");
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();
