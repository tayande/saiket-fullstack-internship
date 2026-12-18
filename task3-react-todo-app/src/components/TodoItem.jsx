import { useState } from "react";

// One task in the list. It has two looks:
//   normal mode – checkbox, text, Edit and Delete buttons
//   edit mode   – a text box with Save and Cancel buttons
// Props: todo ({ id, text, done }), onToggle(id), onEdit(id, newText), onDelete(id)
function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false); // which look to show
  const [editText, setEditText] = useState(todo.text); // text in the edit box

  function startEditing() {
    setEditText(todo.text); // start from the current text
    setIsEditing(true);
  }

  function saveEdit() {
    const cleanText = editText.trim();
    if (cleanText === "") return; // don't allow an empty task
    onEdit(todo.id, cleanText);
    setIsEditing(false);
  }

  function cancelEdit() {
    setIsEditing(false);
  }

  // Keyboard shortcuts in the edit box: Enter saves, Escape cancels
  function handleKeyDown(event) {
    if (event.key === "Enter") saveEdit();
    if (event.key === "Escape") cancelEdit();
  }

  // ----- Edit mode -----
  if (isEditing) {
    return (
      <li className="todo-item editing">
        <input
          type="text"
          className="text-input edit-input"
          value={editText}
          onChange={(event) => setEditText(event.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={120}
          aria-label="Edit task"
          autoFocus
        />
        <div className="item-actions">
          <button
            type="button"
            className="btn btn-primary btn-small"
            onClick={saveEdit}
            disabled={editText.trim() === ""}
          >
            Save
          </button>
          <button type="button" className="btn btn-light btn-small" onClick={cancelEdit}>
            Cancel
          </button>
        </div>
      </li>
    );
  }

  // ----- Normal mode -----
  return (
    <li className={todo.done ? "todo-item done" : "todo-item"}>
      <label className="todo-check">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        <span className="todo-text">{todo.text}</span>
      </label>
      <div className="item-actions">
        <button type="button" className="btn btn-light btn-small" onClick={startEditing}>
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger btn-small"
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
