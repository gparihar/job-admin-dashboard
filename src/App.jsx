import { Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Saved from "./pages/Saved";
import Settings from "./pages/Settings";


function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/login";

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 overflow-x-hidden">
      
      {!isAuthPage && (
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
      )}

      {!isAuthPage && (
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
      )}

      <main
        className={`min-h-screen ${
          isAuthPage ? "" : "pt-16 px-4 md:px-8 md:ml-60"
        }`}
      >
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jobs"
            element={
              <ProtectedRoute>
                <Jobs />
              </ProtectedRoute>
            }
          />
          
          <Route
  path="/saved"
  element={
    <ProtectedRoute>
      <Saved />
    </ProtectedRoute>
  }
/>

<Route
  path="/settings"
  element={
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  }
/>

    <Route
  path="/jobs"
  element={
    <ProtectedRoute role="admin">
      <Jobs />
    </ProtectedRoute>
  }
/>

<Route
  path="/"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>


        </Routes>
      </main>
    </div>
  );
}

export default App;
