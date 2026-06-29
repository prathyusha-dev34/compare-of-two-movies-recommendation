import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

// Global CSS
import "./styles/global.css";

// Compare Context
import { CompareProvider } from "./context/CompareContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <CompareProvider>
      <App />
    </CompareProvider>
  </React.StrictMode>
);