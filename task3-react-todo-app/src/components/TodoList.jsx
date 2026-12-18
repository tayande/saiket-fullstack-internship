import TodoItem from "./TodoItem.jsx";

// Shows the list of tasks, or a friendly message when there are none.
// Props: todos (the tasks to show), filter, and the onToggle/onEdit/onDelete functions.
function TodoList({ todos, filter, onToggle, onEdit, onDelete }) {
  if (todos.length === 0) {
    let message = "No tasks yet. Add your first one above!";
    if (filter === "active") message = "Nothing left to do. Nice work!";
    if (filter === "done") message = "No finished tasks yet.";

    return <p className="empty-text">{message}</p>;
  }

  return (
    <ul className="todo-list">
      {/* One <TodoItem> per task. `key` helps React track each item. */}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
