// ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const user = localStorage.getItem("user_role");
  if (!user || user !== role) {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default ProtectedRoute;
