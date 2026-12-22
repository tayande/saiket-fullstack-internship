// Checks the name, email and age sent in a request.
// Returns a list of error messages. An empty list means everything is valid.

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateUser(data) {
  const errors = [];

  // Name: must be text with at least 2 characters
  if (typeof data.name !== "string" || data.name.trim().length < 2) {
    errors.push("Name is required and must be at least 2 characters.");
  }

  // Email: must be text in the form something@something.something
  if (typeof data.email !== "string" || !emailPattern.test(data.email.trim())) {
    errors.push("A valid email is required, for example name@example.com.");
  }

  // Age: must be a whole number from 1 to 120
  if (!Number.isInteger(data.age) || data.age < 1 || data.age > 120) {
    errors.push("Age is required and must be a whole number between 1 and 120.");
  }

  return errors;
}

module.exports = validateUser;
