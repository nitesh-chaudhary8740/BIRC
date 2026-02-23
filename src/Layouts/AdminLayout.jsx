// src/layouts/AdminLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import AdminNavbar from '../components/admin/AdminNavbar';

const AdminLayout = () => {
  return (
    /* flex-col + min-h-screen makes the footer push to bottom */
    <div className="min-h-screen flex flex-col bg-mdl-bg">
      
      {/* HEADER SECTION - Standard flow (not fixed) */}
      <header className="flex-none z-50">
        <Header />
        <AdminNavbar />
      </header>

      {/* MAIN CONTENT - Grow takes up all available vertical space */}
      <main className="grow container mx-auto px-4 py-6 max-w-7xl">
        {/* min-h allows the white box to look consistent even if empty */}
        <div className="bg-white shadow-sm rounded-sm p-4 min-h-100">
           <Outlet />
        </div>
      </main>

      {/* FOOTER - Sits naturally at the end of content */}
      <footer className="flex-none">
        <Footer />
      </footer>
    </div>
  );
};

export default AdminLayout;