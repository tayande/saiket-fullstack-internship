# Task 3: React To-Do App

**Saiket Systems – Full Stack Development Internship**
**Intern:** Terngu David Ayande

A to-do list app built with **React** and **Vite**. Users can add, edit, complete and delete tasks. It shows React's core features: components, props, state, events and effects.

## Features

- **Add** a task with the Add button or the Enter key; empty tasks are rejected with an error message
- **Edit** a task in place: Save (or Enter) keeps the change, Cancel (or Escape) discards it
- **Delete** a task
- **Mark tasks as done** with a checkbox; done tasks are crossed out
- **Filter** the list: All, Active, Done
- **Clear done** removes every finished task at once
- **Tasks left** counter in the header
- Tasks are **saved in `localStorage`**, so they survive a page refresh
- **Responsive** layout for phones, tablets and laptops

## React concepts used

| Concept | Where |
|---------|-------|
| Components | `App`, `TodoForm`, `TodoFilters`, `TodoList`, `TodoItem` |
| Props | `App` passes the tasks and functions such as `onAdd`, `onEdit` and `onDelete` down to the components |
| State (`useState`) | The task list and filter in `App`; the typed text in `TodoForm`; edit mode in `TodoItem` |
| Events | `onSubmit`, `onChange`, `onClick`, `onKeyDown` |
| Effects (`useEffect`) | Saves the task list to `localStorage` whenever it changes |
| Lists and keys | `todos.map(...)` with `key={todo.id}` in `TodoList` |
| Conditional rendering | Edit mode vs normal mode in `TodoItem`, the empty-list message, the error message |

## Technologies Used

| Technology | Purpose |
|------------|---------|
| React 19 | Components, state and events |
| Vite | Development server and production build |
| CSS | Styling and responsive layout |
| localStorage | Saving tasks in the browser |

## Project Structure

```
task3-react-todo-app/
├── index.html              # The page React draws into (<div id="root">)
├── package.json            # Project name, scripts and dependencies
├── vite.config.js          # Vite settings (React plugin)
├── public/favicon.svg      # Browser tab icon
└── src/
    ├── main.jsx            # Starts the app
    ├── App.jsx             # Main component: holds the tasks and filter state
    ├── App.css             # App styles
    ├── index.css           # Global colours and fonts
    └── components/
        ├── TodoForm.jsx    # Input box for new tasks
        ├── TodoFilters.jsx # All / Active / Done + Clear done
        ├── TodoList.jsx    # The list (or an empty message)
        └── TodoItem.jsx    # One task: normal and edit mode
```

## How to Run

You need [Node.js](https://nodejs.org) (version 20.19 or newer) installed.

```bash
cd task3-react-todo-app
npm install      # download React and Vite (creates node_modules/)
npm run dev      # start the development server
```

Open the address it prints (usually http://localhost:5173) in your browser.

Other commands:

```bash
npm run build    # create an optimised version in dist/
npm run preview  # serve the dist/ version locally
npm run lint     # check the code for problems
```
