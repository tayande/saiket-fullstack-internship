import { useState } from "react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Check the form before sending it (the API checks again on the server)
function validate(name, email, age) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Name must be at least 2 characters.";
  if (!emailPattern.test(email.trim())) errors.email = "Enter a valid email, e.g. name@example.com.";
  const ageNumber = Number(age);
  if (age === "" || !Number.isInteger(ageNumber) || ageNumber < 1 || ageNumber > 120) {
    errors.age = "Age must be a whole number from 1 to 120.";
  }
  return errors;
}

// The form for adding a new user or editing an existing one.
// Props:
//   editingUser – the user being edited, or null when adding
//   onSave(data) – saves the user (returns a Promise; throws if the API refuses)
//   onCancel()   – stops editing
function UserForm({ editingUser, onSave, onCancel }) {
  // Start with the user's details when editing, or empty boxes when adding
  const [name, setName] = useState(editingUser ? editingUser.name : "");
  const [email, setEmail] = useState(editingUser ? editingUser.email : "");
  const [age, setAge] = useState(editingUser ? String(editingUser.age) : "");
  const [errors, setErrors] = useState({}); // one message per field
  const [serverError, setServerError] = useState(""); // message from the API
  const [saving, setSaving] = useState(false); // true while waiting for the API

  const isEditing = editingUser !== null;

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    const found = validate(name, email, age);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // stop if anything is wrong

    setSaving(true);
    try {
      await onSave({ name: name.trim(), email: email.trim(), age: Number(age) });
      if (!isEditing) {
        // Clear the boxes after adding (when editing, the form closes instead)
        setName("");
        setEmail("");
        setAge("");
      }
    } catch (err) {
      setServerError(err.message); // e.g. "This email is already used by another user"
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="user-form" onSubmit={handleSubmit} noValidate>
      <h2>{isEditing ? "Edit profile" : "Add a user"}</h2>

      <label htmlFor="name">Full name</label>
      <input
        id="name"
        type="text"
        className={errors.name ? "has-error" : ""}
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="e.g. Fatima Musa"
        maxLength={100}
      />
      {errors.name && <p className="field-error">{errors.name}</p>}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        className={errors.email ? "has-error" : ""}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="e.g. fatima@example.com"
        maxLength={255}
      />
      {errors.email && <p className="field-error">{errors.email}</p>}

      <label htmlFor="age">Age</label>
      <input
        id="age"
        type="number"
        className={errors.age ? "has-error" : ""}
        value={age}
        onChange={(event) => setAge(event.target.value)}
        placeholder="e.g. 27"
        min={1}
        max={120}
      />
      {errors.age && <p className="field-error">{errors.age}</p>}

      {serverError && <p className="server-error">{serverError}</p>}

      <div className="form-buttons">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving..." : isEditing ? "Save changes" : "Add user"}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-light" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default UserForm;
