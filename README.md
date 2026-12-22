# Saiket Systems – Full Stack Development Internship

**Intern:** Terngu David Ayande
**Duration:** 26 November 2026 – 26 December 2026
**Final submission deadline:** 26 December 2026

| Task | Project | Folder | Status |
|------|---------|--------|--------|
| 1 | Static Portfolio Website | [task1-portfolio-website](task1-portfolio-website/) | ✅ Done |
| 2 | Responsive E-commerce Landing Page (Prime Wears) | [task2-responsive-landing-page](task2-responsive-landing-page/) | ✅ Done |
| 3 | React To-Do App | [task3-react-todo-app](task3-react-todo-app/) | ✅ Done |
| 4 | REST API (Node.js + Express) | [task4-rest-api](task4-rest-api/) | ✅ Done |
| 5 | Database Integration (PostgreSQL) | [task5-database-integration](task5-database-integration/) | ✅ Done |
| 6 | Full Stack User Management System | [task6-user-management-system](task6-user-management-system/) | 🟡 In review |

**Status key:** ✅ Done · 🟡 Built, review or finishing touches left · 🔜 Next · ⏳ Not started

## Progress

### Task 1 – Static Portfolio Website ✅

- Responsive portfolio page built with HTML, CSS, Bootstrap 5 and JavaScript
- Hero section with profile photo, About, Skills and Projects sections
- Project cards with screenshots of PaddyCredit, Prism, Groupie Tracker and ASCII Art Web
- Contact form with JavaScript validation (name, email, subject, message)
- Light/dark theme toggle remembered with `localStorage`
- Task README with screenshots of the desktop, dark mode, mobile and form states

### Task 2 – Responsive E-commerce Landing Page ✅

- Landing page for **Prime Wears**, a fashion store, built with HTML, CSS, Bootstrap 5 and vanilla JavaScript
- Hero, featured products with sale prices, shopping benefits, store story, customer reviews, newsletter and footer
- Add-to-bag counter saved in `localStorage` with a toast message
- Category filter (All, Men, Women, Accessories), newsletter email validation and a light/dark theme toggle

### Task 3 – React To-Do App ✅

- To-do app built with React 19 and Vite
- Add, edit (save/cancel), complete and delete tasks; empty tasks are rejected
- All / Active / Done filters, a tasks-left counter and Clear done
- Tasks saved in `localStorage`
- Split into components: `App`, `TodoForm`, `TodoFilters`, `TodoList`, `TodoItem`

### Task 4 – REST API (Node.js + Express) ✅

- REST API built with Node.js and Express 5
- CRUD endpoints for users (name, email, age): `GET`, `POST`, `PUT`, `DELETE` on `/api/users`
- Validation with clear error messages and status codes (400, 404, 409)
- Postman collection with 8 requests and automatic tests

### Task 5 – Database Integration (PostgreSQL) ✅

- The Task 4 API connected to a PostgreSQL database with the `pg` library
- `users` table created by `schema.sql`, with a unique email rule and two sample users
- Every endpoint runs an SQL query (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) with safe placeholders
- Data is kept after the server restarts; the database address is kept private in `.env`

### Task 6 – Full Stack User Management System

- React front end connected to the Express + PostgreSQL API
- Add, view, search, update and delete user profiles; the page shows live data from the database
- Validation in the browser and on the server, with clear success and error messages
- `npm run setup` installs and builds everything; `npm start` serves the whole app on one address

## Workflow

Each task is built on its own branch (for example `task2-landing-page`) and merged into `main` through a pull request once it has been tested.

## Submission

All six tasks are submitted together by 26 December 2026, with a demo video posted on LinkedIn.
