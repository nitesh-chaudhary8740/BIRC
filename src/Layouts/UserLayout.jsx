// src/layouts/UserLayout.jsx (Apply same logic to AdminLayout)
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import UserNavbar from '../components/user/userNavbar';


const UserLayout = () => {
  return (
    // min-h-screen with flex-col allows the main area to grow
    <div className="min-h-screen flex flex-col bg-mdl-bg">
      
      {/* HEADER SECTION - Static (Scrolls with page) or Sticky */}
      <header className="flex-none z-50">
        <Header />
        <UserNavbar />
      </header>

      {/* MAIN CONTENT - Grow fills the space between header and footer */}
      <main className="grow container mx-auto px-4 py-6 max-w-7xl">
        <div className="bg-white shadow-sm rounded-sm p-4 min-h-75">
           <Outlet />
        </div>
      </main>

      {/* FOOTER - Stays at the bottom of the content */}
      <footer className="flex-none">
        <Footer />
      </footer>
    </div>
  );
};

export default UserLayout;