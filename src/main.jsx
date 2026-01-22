import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { ThemeProvider } from "./context/ThemeContext";
import { SearchProvider } from "./context/SearchContext";
import { SavedJobsProvider } from "./context/SavedJobsContext";
import { JobsProvider } from "./context/JobsContext";
import { Toaster } from "react-hot-toast";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
  <ThemeProvider>
  <SearchProvider>
    <SavedJobsProvider>
      <JobsProvider>
        <BrowserRouter>
          <App />
          <Toaster position="top-right" />
        </BrowserRouter>
      </JobsProvider>
    </SavedJobsProvider>
  </SearchProvider>
</ThemeProvider>
</React.StrictMode>
);
