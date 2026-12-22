# Task 6: Full Stack User Management System

**Saiket Systems – Full Stack Development Internship**
**Intern:** Terngu David Ayande

A full stack app that brings the internship together: a **React** front end talks to an **Express** REST API, which stores user profiles in a **PostgreSQL** database. Users can add, view, search, update and delete profiles, and the page always shows the data from the database.

## Features

- **View** all user profiles loaded from the database, with a live count
- **Add** a user (name, email, age) with form validation in the browser and on the server
- **Update** a profile: Edit fills the form with the user's details; Save changes updates the database
- **Delete** a user after a confirmation prompt
- **Search** by name or email
- Clear messages: success notices, field errors, and API errors such as "This email is already used by another user"
- Data is kept in PostgreSQL, so it is still there after a refresh or server restart
- Responsive: form beside the list on laptops, stacked on phones

## How the parts fit together

```
Browser (React)  ──fetch──>  Express API (/api/users)  ──SQL──>  PostgreSQL (users table)
      ^                              │
      └────────── JSON ──────────────┘
```

| Action in the app | Request from React | SQL run by the API |
|-------------------|--------------------|--------------------|
| Page opens | `GET /api/users` | `SELECT ... FROM users` |
| Add user | `POST /api/users` | `INSERT INTO users ...` |
| Save changes | `PUT /api/users/:id` | `UPDATE users SET ...` |
| Delete | `DELETE /api/users/:id` | `DELETE FROM users ...` |

## Project Structure

```
task6-user-management-system/
├── package.json              # Shortcut scripts for both parts (setup, start, dev)
├── backend/
│   ├── index.js              # Express: API routes + serves the built React app
│   ├── db.js                 # PostgreSQL connection pool
│   ├── routes/users.js       # CRUD routes running SQL queries
│   ├── utils/validateUser.js # Server-side validation
│   ├── schema.sql            # Creates the users table
│   ├── setup-db.js           # npm run db:setup
│   └── .env.example          # Template for the private .env file
└── frontend/
    ├── vite.config.js        # Sends /api requests to the back end while developing
    ├── index.html
    └── src/
        ├── main.jsx          # Starts React
        ├── App.jsx           # Holds the users, editing, search and messages state
        ├── api.js            # fetch calls to the API
        ├── App.css / index.css
        └── components/
            ├── UserForm.jsx  # Add / edit form with validation
            ├── UserList.jsx  # List of users or an empty message
            └── UserCard.jsx  # One profile with Edit and Delete
```

## How to Run

You need [Node.js](https://nodejs.org) and a PostgreSQL database (for example a free [Neon](https://neon.tech) database; the Task 5 database works too).

1. **Add your database address:**
   ```bash
   cd task6-user-management-system
   cp backend/.env.example backend/.env
   ```
   Open `backend/.env` and set `DATABASE_URL` to your connection string (use `sslmode=verify-full`).
2. **Install both parts and build the front end:**
   ```bash
   npm run setup
   ```
3. **Create the users table** (skip if you already ran it for Task 5 on the same database):
   ```bash
   npm run db:setup
   ```
4. **Start the app:**
   ```bash
   npm start
   ```
   Open http://localhost:3000.

### Development mode (live reload)

Use two terminals, both in `task6-user-management-system`:

```bash
npm run dev:backend    # terminal 1: API on http://localhost:3000
npm run dev:frontend   # terminal 2: React on http://localhost:5173
```

Open http://localhost:5173. Changes to the React files appear as soon as they are saved.

## Technologies Used

| Layer | Technology |
|-------|------------|
| Front end | React 19, Vite, CSS |
| Back end | Node.js, Express 5 |
| Database | PostgreSQL with the `pg` library |
| Configuration | dotenv (`.env` file, never committed) |

Login authentication is optional in the task brief and is not included.
