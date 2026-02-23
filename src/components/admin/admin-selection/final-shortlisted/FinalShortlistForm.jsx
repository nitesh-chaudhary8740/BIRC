// File-path: src/components/admin/admin-selection/final-shortlist/FinalShortlistForm.jsx
import React, { useState } from 'react';

const FinalShortlistForm = () => {
  const [filters, setFilters] = useState({
    jobId: '',
    writtenMarks: '',
    medicalMarks: '',
    category: '',
    shortlistStatus: ''
  });

  const jobOptions = [
    "GROUP B ITI PASSED",
    "GROUP C (CLASS 8TH PASSED) - NON ITI GROUP",
    "GROUP 'A' (10TH CLASS PASSED) - NON ITI GROUP",
    "GROUP B : TRADE APPRENTICE: STRUCTURAL FITTER"
  ];

  const categories = ["General", "OBC(CL)", "OBC(NCL)", "SC", "ST", "EWS", "SEBC"];
  const shortlistOptions = ["Shortlisted", "Not Shortlisted", "Rejected by Admin", "ALL"];

  const handleInputChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Filtering Shortlist with:", filters);
    // API call logic for fetching filtered candidates goes here
  };

  return (
    <div className="bg-white shadow-md border border-gray-300 animate-fadeIn">
      {/* Header Bar matching UploadData pattern */}
      <div className="bg-mdl-navy text-white px-4 py-2 text-sm font-bold uppercase tracking-wider">
        Final Shortlist
      </div>

      <form onSubmit={handleSearch} className="p-8 space-y-6">
        <div className="max-w-3xl space-y-4">
          
          {/* 1. Job List Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <label className="text-xs font-black text-slate-700 uppercase">
              Job List : <span className="text-red-600 font-bold">*</span>
            </label>
            <div className="md:col-span-2">
              <select 
                className="gov-input w-full cursor-pointer"
                value={filters.jobId}
                onChange={(e) => handleInputChange('jobId', e.target.value)}
                required
              >
                <option value="">Select</option>
                {jobOptions.map(job => (
                  <option key={job} value={job}>{job}</option>
                ))}
              </select>
            </div>
          </div>

          {/* 2. Written Test Marks */}
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <label className="text-xs font-black text-slate-700 uppercase">
              Written Test Marks :
            </label>
            <div className="md:col-span-2">
              <input 
                type="number"
                placeholder="Enter Marks"
                className="gov-input w-full"
                value={filters.writtenMarks}
                onChange={(e) => handleInputChange('writtenMarks', e.target.value)}
              />
            </div>
          </div>

          {/* 3. Medical Exam Marks */}
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <label className="text-xs font-black text-slate-700 uppercase">
              Medical Exam Marks :
            </label>
            <div className="md:col-span-2">
              <input 
                type="number"
                placeholder="Enter Marks"
                className="gov-input w-full"
                value={filters.medicalMarks}
                onChange={(e) => handleInputChange('medicalMarks', e.target.value)}
              />
            </div>
          </div>

          {/* 4. Search By Category */}
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <label className="text-xs font-black text-slate-700 uppercase">
              Search By Category :
            </label>
            <div className="md:col-span-2">
              <select 
                className="gov-input w-full cursor-pointer"
                value={filters.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
              >
                <option value="">Select</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* 5. Search By Shortlist Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <label className="text-xs font-black text-slate-700 uppercase">
              Search By Shortlist :
            </label>
            <div className="md:col-span-2">
              <select 
                className="gov-input w-full cursor-pointer"
                value={filters.shortlistStatus}
                onChange={(e) => handleInputChange('shortlistStatus', e.target.value)}
              >
                <option value="">Select</option>
                {shortlistOptions.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-slate-100 flex justify-center md:justify-start">
          <button 
            type="submit"
            className="px-12 py-2 bg-mdl-blue text-white text-xs font-black rounded-sm shadow-md hover:bg-mdl-navy transition-all uppercase tracking-widest"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default FinalShortlistForm;