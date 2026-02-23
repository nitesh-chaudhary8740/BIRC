import React from 'react'
import { Navigate } from 'react-router-dom';
import UserLayout from '../../Layouts/UserLayout';

function ProtectedUserRoute({children}) {
  alert("user route invoked")
 const userString = localStorage.getItem('user');
const user = userString ? JSON.parse(userString) : null;

  // 1. Check if logged in
  if (!user) return <Navigate to="/login" replace />;

  // 2. Check for Role Authorization
  if (user.role) {
   if (user.role === 'user' ) {return children}
   else return <Navigate  to={-1} replace/>
  }
}

export default ProtectedUserRoute
