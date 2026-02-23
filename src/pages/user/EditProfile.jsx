// File-path: src/pages/user/EditProfile.jsx
import React from 'react';
import PageTitleAndTimer from '../../components/common/PageTitleAndTimer';


const EditProfile = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto min-h-screen animate-fadeIn font-sans">
      {/* Global Page Title Component */}
      <PageTitleAndTimer title="Online Portal For Apprentice Training School" />

      {/* Page Header Section */}
      <div className="mt-8 mb-6 border-b border-gray-200 pb-2">
        <h2 className="text-xl font-black text-slate-800 border-l-4 border-mdl-navy pl-3">
          Edit Profile
        </h2>
        <p className="text-red-600 text-[11px] font-bold mt-2">* denotes mandatory fields</p>
      </div>

      {/* Main Form Container - Using .gov-table-container for the matching border/shadow */}
      <div className="gov-table-container max-w-4xl bg-white p-6">
        <form className="space-y-1">
          
          {/* Personal Details - Using .gov-row-grid for label/input alignment */}
          <div className="gov-row-grid border-b border-gray-100 py-2">
            <label className="gov-label">Salutation <span className="text-red-600">*</span></label>
            <select className="gov-input max-w-xs">
              <option>Mr.</option>
              <option>Ms.</option>
              <option>Mrs.</option>
            </select>
          </div>

          <div className="gov-row-grid border-b border-gray-100 py-2">
            <label className="gov-label">First Name <span className="text-red-600">*</span></label>
            <input type="text" defaultValue="TEST" className="gov-input max-w-md" />
          </div>

          <div className="gov-row-grid border-b border-gray-100 py-2">
            <label className="gov-label">Middle Name</label>
            <input type="text" defaultValue="ME" className="gov-input max-w-md" />
          </div>

          <div className="gov-row-grid border-b border-gray-100 py-2">
            <label className="gov-label">Last Name</label>
            <input type="text" defaultValue="CSM3424234R" className="gov-input max-w-md" />
          </div>

          <div className="gov-row-grid border-b border-gray-100 py-2">
            <label className="gov-label">Date of Birth <span className="text-red-600">*</span></label>
            <input type="text" defaultValue="01/01/2000" className="gov-input max-w-xs" />
          </div>

          <div className="gov-row-grid border-b border-gray-100 py-2">
            <label className="gov-label">Gender <span className="text-red-600">*</span></label>
            <select className="gov-input max-w-xs">
              <option>Male</option>
              <option>Female</option>
              <option>Transgender</option>
            </select>
          </div>

          {/* Contact Details */}
          <div className="gov-row-grid border-b border-gray-100 py-2">
            <label className="gov-label">Primary Email <span className="text-red-600">*</span></label>
            <input type="email" defaultValue="sourabhnetbeans@gmail.com" className="gov-input max-w-md" />
          </div>

          <div className="gov-row-grid border-b border-gray-100 py-2">
            <label className="gov-label">Alternate Email</label>
            <input type="email" defaultValue="niwohej963@datehype.com" className="gov-input max-w-md" />
          </div>

          <div className="gov-row-grid border-b border-gray-100 py-2">
            <label className="gov-label">Mobile No <span className="text-red-600">*</span></label>
            <input type="text" defaultValue="7428730894" className="gov-input max-w-xs" />
          </div>

          <div className="gov-row-grid py-2">
            <label className="gov-label">Alternate Mobile No</label>
            <input type="text" defaultValue="1234567890" className="gov-input max-w-xs" />
          </div>

          {/* Disability Section - Re-using section-header-bar from global CSS */}
          <div className="mt-8 border border-gray-200 rounded-sm overflow-hidden">
            <div className="section-header-bar bg-slate-50! text-mdl-navy! border-b border-gray-200">
              Are You Physical Disabled
            </div>
            <div className="p-4 flex gap-6 bg-white">
              <label className="flex items-center gap-2 text-sm font-bold cursor-pointer">
                <input type="radio" name="disability" value="yes" className="accent-mdl-navy w-4 h-4" /> Yes
              </label>
              <label className="flex items-center gap-2 text-sm font-bold cursor-pointer">
                <input type="radio" name="disability" value="no" defaultChecked className="accent-mdl-navy w-4 h-4" /> No
              </label>
            </div>
          </div>

          {/* Note Section - Using .gov-note from global CSS */}
          <div className="gov-note">
            <span className="text-red-600 font-black">Note :</span> All special characters like (&gt;, &lt;, =, $, ;, %, ^, :, &, *, ', [, ], {"{, }"}, +, -, _) etc. are not allowed.
          </div>

          {/* Submit Action */}
          <div className="mt-8">
            <button 
              type="submit" 
              className="btn-table-action px-10! py-2.5! text-sm! shadow-md active:translate-y-0.5"
            >
              Update Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;