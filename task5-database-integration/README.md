# Task 5: Database Integration (PostgreSQL)

**Saiket Systems – Full Stack Development Internship**
**Intern:** Terngu David Ayande

The Task 4 REST API, now connected to a **PostgreSQL** database. Users (name, email, age) are stored in a `users` table and every endpoint runs an **SQL query**, so data is kept even after the server restarts.

## What changed from Task 4

| Task 4 | Task 5 |
|--------|--------|
| Users kept in a JavaScript array | Users stored in a PostgreSQL `users` table |
| Data lost when the server restarts | Data saved permanently |
| `find`, `push`, `filter` on the array | `SELECT`, `INSERT`, `UPDATE`, `DELETE` queries |
| Email uniqueness checked in JavaScript | A `UNIQUE` index in the database (returns 409) |

## SQL used by each endpoint

| Method | Endpoint | SQL query |
|--------|----------|-----------|
| GET | `/api/users` | `SELECT ... FROM users ORDER BY id` |
| GET | `/api/users/:id` | `SELECT ... FROM users WHERE id = $1` |
| POST | `/api/users` | `INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING ...` |
| PUT | `/api/users/:id` | `UPDATE users SET name = $1, email = $2, age = $3 WHERE id = $4 RETURNING ...` |
| DELETE | `/api/users/:id` | `DELETE FROM users WHERE id = $1 RETURNING ...` |

`$1`, `$2` ... are **placeholders**: the values are sent separately from the SQL, which protects the database from SQL injection.

## The users table

| Column | Type | Rule |
|--------|------|------|
| `id` | `SERIAL` | Primary key, numbered automatically |
| `name` | `VARCHAR(100)` | Required |
| `email` | `VARCHAR(255)` | Required, unique (capital letters ignored) |
| `age` | `INTEGER` | Required, between 1 and 120 |
| `created_at` | `TIMESTAMPTZ` | Filled in automatically |

The table is created by [`schema.sql`](schema.sql), which also adds two sample users.

## Project Structure

```
task5-database-integration/
├── index.js                 # Express app; checks the database, then starts the server
├── db.js                    # PostgreSQL connection pool (reads DATABASE_URL from .env)
├── schema.sql               # Creates the users table and sample users
├── setup-db.js              # Runs schema.sql (npm run db:setup)
├── routes/users.js          # The five CRUD routes, each running an SQL query
├── utils/validateUser.js    # Checks name, email and age
├── postman/
│   └── saiket-users-api.postman_collection.json
├── .env.example             # Template for the private .env file
├── package.json
└── README.md
```

## How to Run

You need [Node.js](https://nodejs.org) and a PostgreSQL database. A free [Neon](https://neon.tech) database works without installing anything.

1. **Get a database address.** On Neon: create a project, click **Connect** and copy the connection string.
2. **Create the `.env` file:**
   ```bash
   cd task5-database-integration
   cp .env.example .env
   ```
   Open `.env` and replace the example `DATABASE_URL` with your connection string, changing `sslmode=require` to `sslmode=verify-full`. The `.env` file is never committed.
3. **Install and set up the database:**
   ```bash
   npm install
   npm run db:setup    # creates the users table and two sample users
   ```
4. **Start the API:**
   ```bash
   npm run dev
   ```
   The terminal shows `Connected to the database` and `Server running on http://localhost:3000`.

## Testing with Postman

Import `postman/saiket-users-api.postman_collection.json` into Postman and run the 8 requests in order (or click **Run**). They create, read, update and delete a user, then check the 404, 400 and 409 error cases. Because the data is in a database, users you create stay there after the server restarts.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Node.js + Express 5 | Server, routes and JSON responses |
| PostgreSQL | Relational database storing the users |
| pg | Node.js library that sends SQL queries to PostgreSQL |
| dotenv | Loads the database address from `.env` |
| Postman | Testing the API |
