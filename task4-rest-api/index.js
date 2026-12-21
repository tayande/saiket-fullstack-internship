// Entry point: creates the Express app, connects the routes and starts the server.
const express = require("express");
const usersRouter = require("./routes/users");

const app = express();
const PORT = process.env.PORT || 3000;

// MIDDLEWARE: runs on every request before it reaches a route.
// express.json() reads a JSON request body and puts it in req.body.
app.use(express.json());

// Simple request logger: prints e.g. "POST /api/users" in the terminal
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // pass the request on to the next middleware or route
});

// Home route: a quick way to check the server is running
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Saiket Users API",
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

// Error handler: catches errors, such as a request body that is not valid JSON.
// Express knows this is an error handler because it has 4 parameters.
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "The request body is not valid JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
