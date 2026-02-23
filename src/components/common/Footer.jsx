// File Path: src/components/common/Footer.jsx
import React from 'react'


const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-mdl-blue text-white py-4 mt-auto">
      <div className="container mx-auto text-center">
        <p className="text-sm font-medium tracking-wide">
          Copyright © {currentYear} MDL. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
