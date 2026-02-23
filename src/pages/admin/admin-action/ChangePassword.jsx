// File-path: src/pages/admin/admin-action/ChangePassword.jsx
import React, { useState } from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';

const ChangePassword = () => {
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New Password and Confirm Password do not match!");
      return;
    }
    console.log("Updating Password...", passwordData);
    // Submit logic here
  };

  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      {/* Reusable Header resets timer on page load */}
      <PageTitleAndTimer title="Change Password" />

      <div className="flex justify-center mt-12">
        <div className="w-full max-w-md bg-white border-2 border-mdl-navy shadow-xl rounded-sm overflow-hidden">
          
          {/* Header Bar */}
          <div className="bg-mdl-navy text-white px-6 py-3">
            <h3 className="text-lg font-black uppercase tracking-tight">
              Change Password
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            
            {/* Old Password */}
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 uppercase">
                Old Password :
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 group-focus-within:text-mdl-blue">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </span>
                <input 
                  type="password"
                  name="oldPassword"
                  placeholder="Old Password"
                  className="gov-input pl-10 w-full"
                  value={passwordData.oldPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* New Password */}
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 uppercase">
                New Password :
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 group-focus-within:text-mdl-blue">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </span>
                <input 
                  type="password"
                  name="newPassword"
                  placeholder="New Password"
                  className="gov-input pl-10 w-full"
                  value={passwordData.newPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 uppercase">
                Confirm Password :
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 group-focus-within:text-mdl-blue">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </span>
                <input 
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  className="gov-input pl-10 w-full"
                  value={passwordData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 text-center">
              <button 
                type="submit"
                className="w-full py-2.5 bg-mdl-blue text-white text-sm font-black rounded-sm shadow-md hover:bg-mdl-navy transition-all uppercase tracking-widest border-b-4 border-blue-900 active:border-b-0 active:translate-y-1"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
      
      {/* Background Submarine Branding Note */}
      <div className="mt-12 opacity-10 flex justify-center">
         <img 
          src="/assets/submarine-silhouette.png" 
          alt="MDL Branding" 
          className="h-32 object-contain"
          onError={(e) => e.target.style.display = 'none'}
        />
      </div>
    </div>
  );
};

export default ChangePassword;