import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

const AdminRoute = () => {
  const { currentUser } = useAuth();

  // If the user is not an agent, redirect them to the homepage
  return currentUser && currentUser.role === 'agent' ? <Outlet /> : <Navigate to="/" />;
};

export default AdminRoute;