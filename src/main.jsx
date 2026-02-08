import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { KraftProvider } from "./context/KraftContext";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <KraftProvider>
        <App />
      </KraftProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
