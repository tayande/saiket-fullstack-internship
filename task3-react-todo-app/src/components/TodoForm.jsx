import { useState } from "react";

// The box at the top where a new task is typed.
// Props: onAdd(text) – a function from App that adds the task.
function TodoForm({ onAdd }) {
  const [text, setText] = useState(""); // what is typed in the box
  const [error, setError] = useState(""); // error message ("" means no error)

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    const cleanText = text.trim();
    if (cleanText === "") {
      setError("Please type a task before adding it.");
      return;
    }

    onAdd(cleanText); // tell App to add the task
    setText(""); // empty the box
    setError("");
  }

  function handleChange(event) {
    setText(event.target.value); // keep state in step with the input
    if (error) setError(""); // hide the error once the user types
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          type="text"
          className={error ? "text-input has-error" : "text-input"}
          placeholder="What do you need to do?"
          value={text}
          onChange={handleChange}
          maxLength={120}
          aria-label="New task"
        />
        <button type="submit" className="btn btn-primary">
          Add
        </button>
      </div>
      {error && <p className="error-text">{error}</p>}
    </form>
  );
}

export default TodoForm;
