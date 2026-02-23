// File-path: src/pages/admin/admin-masters/EmailTemplate.jsx
import React from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';

const EmailTemplate = () => {
  const pageName = "Email Template";

   return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      {/* Session Timer and Page Title */}
      <PageTitleAndTimer title={pageName} />

      <div className="mt-8 bg-white shadow-md border border-gray-300 min-h-112.5 flex flex-col">
        
        {/* The Blue Strip with Dynamic Page Name */}
        <div className="bg-mdl-navy text-white px-4 py-1 text-xs font-black uppercase tracking-widest">
          {pageName} List
        </div>
        
        {/* Centered Message Box */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full border border-slate-200 bg-slate-50 p-12 text-center rounded-sm shadow-inner">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-mdl-gold/10 text-mdl-gold mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            
            <h3 className="text-mdl-navy font-black text-lg uppercase mb-2">
              Service Pending
            </h3>
            
            <p className="text-[12px] font-bold text-slate-500 uppercase italic leading-relaxed">
              Awaiting for error resolution from the technical team.
            </p>

            <div className="mt-8">
              <div className="h-1 w-12 bg-mdl-blue mx-auto mb-4"></div>
              <p className="text-[10px] text-slate-400 font-medium uppercase">
                Reference: Masters Module / {pageName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailTemplate;