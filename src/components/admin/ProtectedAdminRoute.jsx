// src/components/common/ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AdminLayout from '../../Layouts/AdminLayout';

const ProtectedAdminRoute = ({children}) => {
alert("admin route invoked")
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  // 1. Check if logged in
  if (!user) return <Navigate to="/login" replace />;

  // 2. Check for Role Authorization
  if (user.role) {
   if (user.role === 'admin' ) {return children}
   else return <Navigate  to={-1} replace/>
  }

};

export default ProtectedAdminRoute;