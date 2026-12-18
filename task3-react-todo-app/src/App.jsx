import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoFilters from "./components/TodoFilters.jsx";
import TodoList from "./components/TodoList.jsx";
import "./App.css";

// The name the tasks are saved under in the browser's localStorage
const STORAGE_KEY = "saiket-todos";

// Read saved tasks when the app first loads (an empty list if nothing is saved)
function loadTodos() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

function App() {
  // STATE: data that can change. When it changes, React redraws the page.
  const [todos, setTodos] = useState(loadTodos); // the list of tasks
  const [filter, setFilter] = useState("all"); // "all", "active" or "done"

  // EFFECT: every time `todos` changes, save the list to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // ---------- Functions that change the tasks ----------

  // ADD: create a new task object and put it at the end of the list
  function addTodo(text) {
    const newTodo = {
      id: Date.now(), // a unique number (milliseconds since 1970)
      text: text,
      done: false,
    };
    setTodos([...todos, newTodo]); // a NEW array: the old tasks + the new one
  }

  // DELETE: keep every task except the one with this id
  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  // TOGGLE: flip one task between done and not done
  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  // EDIT: replace the text of one task
  function editTodo(id, newText) {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  }

  // CLEAR DONE: remove all completed tasks at once
  function clearDone() {
    setTodos(todos.filter((todo) => !todo.done));
  }

  // ---------- Values worked out from the state ----------

  // Which tasks to show for the chosen filter
  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "done") return todo.done;
    return true; // "all"
  });

  const tasksLeft = todos.filter((todo) => !todo.done).length;
  const doneCount = todos.length - tasksLeft;

  // ---------- What appears on the page (JSX) ----------
  return (
    <main className="app">
      <section className="todo-card">
        <header className="todo-header">
          <h1>My Tasks</h1>
          <p className="subtitle">
            {tasksLeft === 1 ? "1 task left" : `${tasksLeft} tasks left`}
          </p>
        </header>

        {/* Each component gets the data and functions it needs as props */}
        <TodoForm onAdd={addTodo} />

        <TodoFilters
          filter={filter}
          onFilterChange={setFilter}
          doneCount={doneCount}
          onClearDone={clearDone}
        />

        <TodoList
          todos={visibleTodos}
          filter={filter}
          onToggle={toggleTodo}
          onEdit={editTodo}
          onDelete={deleteTodo}
        />
      </section>

      <footer className="app-footer">
        Built with React by Terngu David Ayande · Saiket Systems Internship
      </footer>
    </main>
  );
}

export default App;
