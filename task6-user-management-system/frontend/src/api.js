// All the calls from the React app to the back end API live in this one file.
const BASE_URL = "/api/users";

// Send a request, read the JSON reply, and turn API errors into a JavaScript Error
async function request(url, options) {
  const response = await fetch(url, options);

  // Read the JSON reply. If the reply isn't JSON (e.g. the back end is not running),
  // use an empty object so the error message below still works.
  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    // The API sends { errors: [...] } for invalid data, or { error: "..." } otherwise
    const message = data.errors ? data.errors.join(" ") : data.error;
    throw new Error(message || "Something went wrong. Please try again.");
  }
  return data;
}

// The options for sending a user as JSON
function jsonOptions(method, user) {
  return {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  };
}

// READ: all users
export function getUsers() {
  return request(BASE_URL);
}

// CREATE: a new user { name, email, age }
export function createUser(user) {
  return request(BASE_URL, jsonOptions("POST", user));
}

// UPDATE: the user with this id
export function updateUser(id, user) {
  return request(`${BASE_URL}/${id}`, jsonOptions("PUT", user));
}

// DELETE: the user with this id
export function deleteUser(id) {
  return request(`${BASE_URL}/${id}`, { method: "DELETE" });
}
