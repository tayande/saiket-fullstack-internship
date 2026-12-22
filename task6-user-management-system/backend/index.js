// Entry point: the API at /api/users, plus the built React app for every other page.
const path = require("path");
const fs = require("fs");
const express = require("express");
const pool = require("./db");
const usersRouter = require("./routes/users");

const app = express();
const PORT = process.env.PORT || 3000;

// The React app's production build (created by "npm run build" in ../frontend)
const FRONTEND_DIST = path.join(__dirname, "..", "frontend", "dist");

// MIDDLEWARE: express.json() reads a JSON request body into req.body
app.use(express.json());

// Simple request logger for API calls, e.g. "POST /api/users"
app.use("/api", (req, res, next) => {
  console.log(`${req.method} /api${req.url}`);
  next();
});

// ---------- API ----------
app.use("/api/users", usersRouter);

// Any other /api address that doesn't exist
app.use("/api", (req, res) => {
  res.status(404).json({ error: `Route ${req.method} /api${req.url} not found` });
});

// ---------- FRONT END ----------
if (fs.existsSync(FRONTEND_DIST)) {
  // Send the built files (index.html, JavaScript, CSS, images)
  app.use(express.static(FRONTEND_DIST));

  // For any other page, send index.html and let React draw it
  app.get("/{*page}", (req, res) => {
    res.sendFile(path.join(FRONTEND_DIST, "index.html"));
  });
} else {
  app.get("/", (req, res) => {
    res.send("The API is running. Build the front end first: run \"npm run build\" in the frontend folder.");
  });
}

// Error handler: invalid JSON bodies, database problems and other errors end up here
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
    console.error("Check DATABASE_URL in backend/.env.");
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`User Management System running on http://localhost:${PORT}`);
  });
}

start();
