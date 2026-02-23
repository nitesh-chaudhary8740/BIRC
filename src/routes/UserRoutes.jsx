// File-path: src/routes/UserRoutes.jsx
import React from 'react';
import { Routes, Route, Navigate } from "react-router-dom";
import UserLayout from '../Layouts/UserLayout';
import UserDashboard from '../pages/user/UserDashboard';
import ContactUs from '../pages/user/ContactUs';
import ChangePassword from '../pages/user/ChangePassword';
import EditProfile from '../pages/user/EditProfile';
import ProtectedRoute from '../components/common/ProtectedRoute';
import ProtectedUserRoute from '../components/user/ProtectedUserRoute';
import NotFound from '../pages/common/NotFound';
// Placeholder imports for remaining user pages

function UserRoutes() {
  return (
    <Routes>
      {/* User Route Group using the Flexbox-optimized UserLayout */}
      <Route path="/user/*" element={<ProtectedRoute/>}>

        {/* Dashboard / Home */}
        <Route index element={<UserDashboard />} />
        <Route path="home" element={<UserDashboard />} />
        
        {/* Menu Items */}
        <Route path="contact" element={<ContactUs />} />
        <Route path="edit-profile" element={<EditProfile />} />
        <Route path="change-password" element={<ChangePassword />} />
       <Route path="*" element={<Navigate to="/404" replace />} />
       

      </Route>
    </Routes>
  );
}

export default UserRoutes;