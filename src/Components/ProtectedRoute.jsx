import React from "react";
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const location = useLocation();

  // ❌ If no token → redirect to login, but remember where user tried to go
  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // ✅ If token exists → render the requested page
  return children;
}

export default ProtectedRoute;

