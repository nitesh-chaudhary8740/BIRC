// File-path: src/components/admin/admin-masters/city/CityForm.jsx
import React from 'react';

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", 
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", 
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", 
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

const CityForm = () => {
  return (
    <div className="space-y-8">
      {/* Add Section */}
      <div className="gov-table-container">
        <div className="bg-mdl-navy text-white px-4 py-2 text-xs font-black uppercase tracking-widest">
          Add
        </div>
        <div className="p-6 bg-white grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div className="space-y-1">
            <label className="gov-label uppercase text-[11px] font-bold">State <span className="text-red-600">*</span></label>
            <select className="gov-input cursor-pointer">
              <option value="">Select State</option>
              <option value="All">All Over India</option>
              {INDIAN_STATES.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="gov-label uppercase text-[11px] font-bold">Enter City <span className="text-red-600">*</span></label>
            <input type="text" className="gov-input" placeholder="e.g. Mumbai" />
          </div>
          <button className="px-8 py-2 bg-mdl-blue text-white text-xs font-bold rounded-sm hover:bg-mdl-navy transition-all h-[38px] uppercase shadow-md">
            Add
          </button>
        </div>
      </div>

      {/* Search Section */}
      <div className="gov-table-container">
        <div className="bg-mdl-navy text-white px-4 py-2 text-xs font-black uppercase tracking-widest">
          Search
        </div>
        <div className="p-6 bg-white grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <input type="text" className="gov-input" placeholder="Search City" />
          <select className="gov-input cursor-pointer">
            <option value="">Search State</option>
            {INDIAN_STATES.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
          <button className="px-8 py-2 bg-mdl-blue text-white text-xs font-bold rounded-sm hover:bg-mdl-navy transition-all h-[38px] uppercase shadow-md">
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default CityForm;