import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

const ProtectedRoute = () => {
  const { currentUser } = useAuth();

  // If the user is not logged in, redirect them to the login page
  // Otherwise, render the child routes (the protected content)
  return currentUser ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;