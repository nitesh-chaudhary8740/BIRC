// File-path: src/components/admin/admin-selection/shortlist/ShortListCandidateForm.jsx
import React, { useState } from 'react';

const ShortListCandidateForm = () => {
  const [formData, setFormData] = useState({
    jobList: '',
    testType: '',
    jobRegNumbers: '',
    testDate: ''
  });

  const jobOptions = [
    "GROUP B ITI PASSED",
    "GROUP C (CLASS 8TH PASSED) - NON ITI GROUP",
    "GROUP 'A' (10TH CLASS PASSED) - NON ITI GROUP"
  ];

  const testTypeOptions = ["Online Test", "Practical Test", "Interview"];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Shortlisting Candidates:", formData);
  };

  return (
    <div className="bg-white shadow-md border border-gray-300 animate-fadeIn">
      {/* English-Only Header */}
      <div className="bg-mdl-navy text-white px-4 py-2 text-sm font-bold uppercase tracking-wider">
        Shortlist Candidate
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-4">
        <div className="max-w-4xl space-y-4">
          
          {/* 1. Job List */}
          <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] items-center gap-4">
            <label className="gov-label mb-0 uppercase text-xs">
              Job List : <span className="text-red-600 font-black">*</span>
            </label>
            <select 
              className="gov-input max-w-md cursor-pointer"
              value={formData.jobList}
              onChange={(e) => handleInputChange('jobList', e.target.value)}
              required
            >
              <option value="">Select</option>
              {jobOptions.map(job => <option key={job} value={job}>{job}</option>)}
            </select>
          </div>

          {/* 2. Test Type */}
          <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] items-center gap-4">
            <label className="gov-label mb-0 uppercase text-xs">
              Test Type : <span className="text-red-600 font-black">*</span>
            </label>
            <select 
              className="gov-input max-w-md cursor-pointer"
              value={formData.testType}
              onChange={(e) => handleInputChange('testType', e.target.value)}
              required
            >
              <option value="">Select</option>
              {testTypeOptions.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>

          {/* 3. Job Registration Numbers */}
          <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] items-start gap-4">
            <label className="gov-label mb-0 uppercase text-xs pt-2">
              Job Registration Numbers : <span className="text-red-600 font-black">*</span>
            </label>
            <textarea 
              className="gov-input max-w-md min-h-[100px] resize-none"
              value={formData.jobRegNumbers}
              onChange={(e) => handleInputChange('jobRegNumbers', e.target.value)}
              placeholder="Enter comma separated numbers..."
              required
            />
          </div>

          {/* 4. Test Date */}
          <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] items-center gap-4">
            <label className="gov-label mb-0 uppercase text-xs">
              Test date : <span className="text-red-600 font-black">*</span>
            </label>
            <div className="max-w-md">
              <input 
                type="text" 
                placeholder="DD/MM/YYYY"
                className="gov-input"
                value={formData.testDate}
                onChange={(e) => handleInputChange('testDate', e.target.value)}
                required
              />
              <span className="text-[11px] text-slate-500 font-bold mt-1 block tracking-tight">Format: DD/MM/YYYY</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-6 border-t border-slate-100 mt-6">
          <button 
            type="submit"
            className="px-8 py-2 bg-mdl-blue text-white text-xs font-black rounded-sm shadow-md hover:bg-mdl-navy transition-all uppercase tracking-widest"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default ShortListCandidateForm;