// File-path: src/pages/user/ContactUs.jsx
import React from 'react';
import PageTitleAndTimer from '../../components/common/PageTitleAndTimer';

const ContactUs = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn font-sans">
      {/* Maintaining consistency with the Dashboard and Admin pages */}
      <PageTitleAndTimer title="Contact Us" />


      {/* Main Contact Box */}
      <div className="bg-white border border-slate-800 rounded-sm shadow-sm overflow-hidden">
        {/* Header Section */}
        <div className="border-b border-slate-800 p-4 bg-slate-50">
          <h3 className="text-sm font-black text-mdl-navy uppercase tracking-wide">
            For Apprentice Recruitment
          </h3>
        </div>

        {/* Details Section */}
        <div className="p-6 space-y-4">
          <div className="space-y-1">
            <p className="text-lg font-black text-slate-800">Mr Arunesh Mudgal</p>
            <p className="text-sm font-bold text-slate-600 italic">Manager (ATS)</p>
          </div>

          <div className="space-y-1 text-sm font-bold text-slate-700 leading-relaxed uppercase">
            <p>Mazagon Dock Shipbuilders Limited</p>
            <p>Dock Yard Road, Mumbai - 400010</p>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <p className="text-xs font-black text-slate-500 uppercase mb-1">Phone Number</p>
            <a 
              href="tel:022-2376-4149" 
              className="text-mdl-blue font-black text-base hover:underline transition-all"
            >
              022-2376-4149
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;