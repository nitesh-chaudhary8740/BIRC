// File-path: src/pages/admin/EditProfile.jsx
import React, { useState } from 'react';
import PageTitleAndTimer from '../../components/common/PageTitleAndTimer';


const EditProfile = () => {
  // Initial state based on Screenshot (137)
  const [formData, setFormData] = useState({
    salutation: "Mr.",
    firstName: "UTTAM",
    middleName: "SDFZX",
    lastName: "VERMA",
    dob: "1998-05-13", // formatted for date input
    gender: "Male",
    primaryEmail: "roshan1234@mailinator.com",
    alternateEmail: "",
    mobileNo: "7290828610",
    alternateMobileNo: "2313523543",
    isPhysicalDisabled: "No"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen">
      <PageTitleAndTimer title="Edit Profile" />

      <div className="mt-8 flex justify-center">
        <div className="w-full max-w-3xl bg-white shadow-lg rounded-sm border border-gray-200 overflow-hidden animate-fadeIn">
          <div className="p-8 space-y-5">
            
            {/* Salutation */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                Salutation <span className="text-red-600">*</span>
              </label>
              <select 
                name="salutation"
                value={formData.salutation}
                onChange={handleChange}
                className="md:w-2/3 gov-input h-9"
              >
                <option value="Mr.">Mr.</option>
                <option value="Ms.">Ms.</option>
                <option value="Mrs.">Mrs.</option>
              </select>
            </div>

            {/* First Name */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                First Name <span className="text-red-600">*</span>
              </label>
              <input 
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="md:w-2/3 gov-input h-9"
              />
            </div>

            {/* Middle Name */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                Middle Name
              </label>
              <input 
                type="text"
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                className="md:w-2/3 gov-input h-9"
              />
            </div>

            {/* Last Name */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                Last Name
              </label>
              <input 
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="md:w-2/3 gov-input h-9"
              />
            </div>

            {/* DOB */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                Date of Birth <span className="text-red-600">*</span>
              </label>
              <input 
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="md:w-2/3 gov-input h-9"
              />
            </div>

            {/* Gender */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                Gender <span className="text-red-600">*</span>
              </label>
              <select 
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="md:w-2/3 gov-input h-9"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Primary Email (ReadOnly per Screenshot 138) */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                Primary Email <span className="text-red-600">*</span>
              </label>
              <input 
                type="email"
                value={formData.primaryEmail}
                readOnly
                className="md:w-2/3 gov-input h-9 bg-gray-100 cursor-not-allowed italic text-slate-500"
              />
            </div>

            {/* Alternate Email */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                Alternate Email
              </label>
              <input 
                type="email"
                name="alternateEmail"
                value={formData.alternateEmail}
                onChange={handleChange}
                className="md:w-2/3 gov-input h-9"
              />
            </div>

            {/* Mobile No */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                Mobile No <span className="text-red-600">*</span>
              </label>
              <input 
                type="text"
                name="mobileNo"
                value={formData.mobileNo}
                onChange={handleChange}
                className="md:w-2/3 gov-input h-9"
              />
            </div>

            {/* Alternate Mobile No */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                Alternate Mobile No
              </label>
              <input 
                type="text"
                name="alternateMobileNo"
                value={formData.alternateMobileNo}
                onChange={handleChange}
                className="md:w-2/3 gov-input h-9"
              />
            </div>

            {/* Physical Disability */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 border-t border-gray-100 pt-4">
              <label className="md:w-1/3 text-[12px] font-bold text-slate-700 uppercase">
                Are You Physical Disable <span className="text-red-600">*</span>
              </label>
              <div className="md:w-2/3 flex items-center gap-8">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="isPhysicalDisabled" 
                    value="Yes" 
                    checked={formData.isPhysicalDisabled === "Yes"}
                    onChange={handleChange}
                    className="accent-mdl-blue"
                  />
                  <span className="text-xs font-bold group-hover:text-mdl-blue transition-colors">Yes</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="isPhysicalDisabled" 
                    value="No" 
                    checked={formData.isPhysicalDisabled === "No"}
                    onChange={handleChange}
                    className="accent-mdl-blue"
                  />
                  <span className="text-xs font-bold group-hover:text-mdl-blue transition-colors">No</span>
                </label>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-6 flex justify-center">
              <button className="px-12 py-2.5 bg-mdl-navy text-white text-xs font-black uppercase tracking-widest rounded-sm hover:bg-mdl-blue transition-all shadow-lg active:scale-95">
                Update
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;