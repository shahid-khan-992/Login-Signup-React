// components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  if (!isLoggedIn) {
    // Agar login nahi kiya hai to login page pe bhej do
    return <Navigate to="/login" />;
  }

  // Agar login kiya hai to children dikhaye
  return children;
};

export default ProtectedRoute;
