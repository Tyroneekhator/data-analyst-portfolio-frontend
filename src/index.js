import React from "react";
import { createRoot } from "react-dom/client";
import Portfolio from "./portfolio.jsx";
import "./index.css";

// Get the root element from the HTML document
const container = document.getElementById("root");

// Create a root to render the React application
const root = createRoot(container);

// Render the main Portfolio component inside the root
root.render(
  <React.StrictMode>
    <Portfolio />
  </React.StrictMode>
);
