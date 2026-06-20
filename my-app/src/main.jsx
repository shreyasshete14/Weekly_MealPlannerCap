import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ErrorBoundary from "./components/ErrorBoundary";



import Land from "./pages/Landing_page";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/dashboard";
import Today from "./pages/today";

import UserPreferencePage from "./pages/UserPreference";
import SettingsPage from './pages/SettingsPage';
import RecipeDetail from "./pages/RecipeDetail";



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
  
    <Router>
      <AuthProvider>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Land />} />
            
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/user-preferences" element={<UserPreferencePage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/today" element={<Today />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/recipes/:recipeId" element={<RecipeDetail />} />
           
          </Routes>
        </ErrorBoundary>
      </AuthProvider>
    </Router>

  </React.StrictMode >
);