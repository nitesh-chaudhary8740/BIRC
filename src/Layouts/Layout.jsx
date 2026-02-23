import React from 'react';
import { Outlet } from 'react-router-dom';
import PreHeader from './PreHeader';
import Header from './Header';
import Footer from './Footer';

import { navMenus } from './navMenus';
import SocialSidebar from './SocialSideBar';

/**
 * Layout Component
 * Final Assembly for NABI Modernized UI
 * Compliant with DBIM 3.0 Standards
 */
const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col font-inter selection:bg-[#025d7b] selection:text-white">
      
      {/* 1. Pre-Header (Accessibility & Language) */}
      <PreHeader />

      {/* 2. Merged Header & Navbar (Branding + navMenus) */}
      <Header menus={navMenus} />

      {/* 3. Sticky Social Media Sidebar (Fixed to Right) */}
      <SocialSidebar />

      {/* 4. Main Content Area */}
      {/* The 'Outlet' renders the Index page or other specific routes */}
      <main id="main-content" className="flex-grow bg-white">
        <Outlet /> 
  
      </main>

      {/* 5. Footer (Policies & Contact) */}
      <Footer />
      
    </div>
  );
};

export default Layout;