import UserCard from "./UserCard.jsx";

// Shows the users as cards, or a message when there are none.
// Props: users, hasSearch (is a search active?), editingId, onEdit(user), onDelete(user)
function UserList({ users, hasSearch, editingId, onEdit, onDelete }) {
  if (users.length === 0) {
    return (
      <p className="muted">
        {hasSearch ? "No users match your search." : "No users yet. Add the first one!"}
      </p>
    );
  }

  return (
    <ul className="user-list">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          isEditing={user.id === editingId}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default UserList;
