// Entry point: this file starts the React app.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Find the <div id="root"> in index.html and draw the <App /> component inside it.
// StrictMode runs extra checks while developing and shows warnings in the console.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
