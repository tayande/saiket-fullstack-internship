// One user's profile card.
// Props: user ({ id, name, email, age, created_at }), isEditing, onEdit(user), onDelete(user)

// "Fatima Musa" -> "FM"
function initials(name) {
  return name
    .split(" ")
    .filter((part) => part !== "")
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

// "2026-12-22T11:05:00.000Z" -> "22 Dec 2026"
function formatDate(text) {
  return new Date(text).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function UserCard({ user, isEditing, onEdit, onDelete }) {
  return (
    <li className={isEditing ? "user-card editing" : "user-card"}>
      <div className="avatar">{initials(user.name)}</div>

      <div className="user-info">
        <p className="user-name">{user.name}</p>
        <p className="user-email">{user.email}</p>
        <p className="user-meta">
          Age {user.age} · Joined {formatDate(user.created_at)}
        </p>
      </div>

      <div className="user-actions">
        <button type="button" className="btn btn-light btn-small" onClick={() => onEdit(user)}>
          Edit
        </button>
        <button type="button" className="btn btn-danger btn-small" onClick={() => onDelete(user)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default UserCard;
