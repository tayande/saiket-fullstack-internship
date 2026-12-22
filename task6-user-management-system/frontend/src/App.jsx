import { useState, useEffect } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "./api.js";
import UserForm from "./components/UserForm.jsx";
import UserList from "./components/UserList.jsx";
import "./App.css";

function App() {
  // STATE
  const [users, setUsers] = useState([]); // users loaded from the database
  const [loading, setLoading] = useState(true); // true while the first load runs
  const [loadError, setLoadError] = useState(""); // shown if loading fails
  const [editingUser, setEditingUser] = useState(null); // the user being edited, or null
  const [search, setSearch] = useState(""); // text typed in the search box
  const [notice, setNotice] = useState(""); // short success message

  // EFFECT: load the users once, when the page first opens
  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);
    setLoadError("");
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setLoadError(`Could not load users: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  // Show a success message for 3 seconds
  function showNotice(message) {
    setNotice(message);
    setTimeout(() => setNotice(""), 3000);
  }

  // SAVE: called by UserForm. Creates or updates, depending on editingUser.
  // If the API refuses, the error is thrown back so the form can show it.
  async function handleSave(formData) {
    if (editingUser) {
      const updated = await updateUser(editingUser.id, formData);
      setUsers(users.map((user) => (user.id === updated.id ? updated : user)));
      setEditingUser(null);
      showNotice(`${updated.name}'s profile was updated.`);
    } else {
      const created = await createUser(formData);
      setUsers([...users, created]);
      showNotice(`${created.name} was added.`);
    }
  }

  // DELETE: ask first, then remove from the database and the list
  async function handleDelete(user) {
    const sure = window.confirm(`Delete ${user.name}? This cannot be undone.`);
    if (!sure) return;

    try {
      await deleteUser(user.id);
      setUsers(users.filter((u) => u.id !== user.id));
      if (editingUser && editingUser.id === user.id) setEditingUser(null);
      showNotice(`${user.name} was deleted.`);
    } catch (err) {
      alert(`Could not delete: ${err.message}`);
    }
  }

  // SEARCH: show only users whose name or email contains the search text
  const searchText = search.trim().toLowerCase();
  const visibleUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText)
  );

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>User Management System</h1>
          <p>Add, view, update and delete user profiles stored in a PostgreSQL database.</p>
        </div>
      </header>

      <main className="container layout">
        {/* Left: the add / edit form */}
        <section className="panel">
          <UserForm
            key={editingUser ? editingUser.id : "new"} // a new key resets the form
            editingUser={editingUser}
            onSave={handleSave}
            onCancel={() => setEditingUser(null)}
          />
        </section>

        {/* Right: the list of users */}
        <section className="panel">
          <div className="list-header">
            <h2>
              Users <span className="count">{users.length}</span>
            </h2>
            <input
              type="search"
              className="search-input"
              placeholder="Search by name or email"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search users"
            />
          </div>

          {notice && <p className="notice">{notice}</p>}

          {loading && <p className="muted">Loading users...</p>}

          {loadError && (
            <div className="load-error">
              <p>{loadError}</p>
              <button type="button" className="btn btn-light" onClick={loadUsers}>
                Try again
              </button>
            </div>
          )}

          {!loading && !loadError && (
            <UserList
              users={visibleUsers}
              hasSearch={searchText !== ""}
              editingId={editingUser ? editingUser.id : null}
              onEdit={setEditingUser}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>

      <footer className="app-footer">
        Built with React, Express and PostgreSQL by Terngu David Ayande · Saiket Systems Internship
      </footer>
    </div>
  );
}

export default App;
