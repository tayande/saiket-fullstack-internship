# Task 4: REST API with Node.js and Express

**Saiket Systems – Full Stack Development Internship**
**Intern:** Terngu David Ayande

A REST API built with **Node.js** and **Express** that performs CRUD operations (Create, Read, Update, Delete) on a **User** with the fields `name`, `email` and `age`. It is tested with **Postman**.

Users are stored in memory (a JavaScript array), so they reset when the server restarts. Task 5 connects the API to a database.

## Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Success status |
|--------|----------|-------------|----------------|
| GET | `/api/users` | List all users | 200 OK |
| GET | `/api/users/:id` | Get one user by id | 200 OK |
| POST | `/api/users` | Create a user | 201 Created |
| PUT | `/api/users/:id` | Update a user | 200 OK |
| DELETE | `/api/users/:id` | Delete a user | 200 OK |

### Request body (POST and PUT)

```json
{
  "name": "Fatima Musa",
  "email": "fatima.musa@example.com",
  "age": 27
}
```

### Example response (POST)

```json
{
  "id": 3,
  "name": "Fatima Musa",
  "email": "fatima.musa@example.com",
  "age": 27
}
```

## Validation and errors

| Rule | Error status |
|------|--------------|
| `name` is required, at least 2 characters | 400 Bad Request |
| `email` is required and must be a valid email | 400 Bad Request |
| `age` is required, a whole number from 1 to 120 | 400 Bad Request |
| The id in the URL must be a whole number | 400 Bad Request |
| The request body must be valid JSON | 400 Bad Request |
| No user has that id | 404 Not Found |
| The email already belongs to another user | 409 Conflict |
| The route does not exist | 404 Not Found |

Validation errors list every problem at once:

```json
{
  "errors": [
    "Name is required and must be at least 2 characters.",
    "A valid email is required, for example name@example.com.",
    "Age is required and must be a whole number between 1 and 120."
  ]
}
```

## Project Structure

```
task4-rest-api/
├── index.js                 # Creates the app, adds middleware, connects routes, starts the server
├── routes/users.js          # The five CRUD routes and the in-memory users array
├── utils/validateUser.js    # Checks name, email and age
├── postman/
│   └── saiket-users-api.postman_collection.json   # Ready-made Postman requests with tests
├── package.json
└── README.md
```

## How to Run

You need [Node.js](https://nodejs.org) installed.

```bash
cd task4-rest-api
npm install    # download Express
npm run dev    # start the server (restarts automatically when a file is saved)
```

The terminal shows `Server running on http://localhost:3000`. Open that address in a browser to see the list of endpoints.

## Testing with Postman

1. Open Postman and click **Import**.
2. Choose `postman/saiket-users-api.postman_collection.json`.
3. Open the **Saiket Users API (Task 4)** collection and send the requests in order (1 to 8), or click **Run** to run them all.

The collection creates a user, reads it, updates it, deletes it, then checks the error cases (404, 400 and 409). Each request has tests that check the status code and the response.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Node.js | Runs JavaScript on the server |
| Express 5 | Routing, middleware and JSON responses |
| Postman | Sending requests and testing the API |
