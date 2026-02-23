// File-path: src/components/admin/admin-home/upload-data/UploadDataForm.jsx
import React, { useState } from 'react';

const UploadDataForm = () => {
  const [formData, setFormData] = useState({
    jobId: '',
    uploadType: '',
    file: null
  });

  const jobOptions = [
    "GROUP B ITI PASSED",
    "GROUP C (CLASS 8TH PASSED) - NON ITI GROUP",
    "GROUP 'A' (10TH CLASS PASSED) - NON ITI GROUP",
    "GROUP B : TRADE APPRENTICE: STRUCTURAL FITTER"
  ];

  const uploadTypeOptions = [
    "Written test User Name and password",
    "Written test Marks and Shortlist for Medical Exam",
    "Upload Medical Exam Result",
    "Assign Trade To Shortlisted Candidate"
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Uploading Data:", formData);
    // Logic for API call goes here
  };

  return (
    <div className="bg-white shadow-md border border-gray-300 animate-fadeIn">
      {/* Blue Header Bar */}
      <div className="bg-mdl-navy text-white px-4 py-2 text-sm font-bold uppercase tracking-wider">
        Upload Data
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div className="max-w-3xl space-y-4">
          
          {/* 1. Job List Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <label className="text-xs font-black text-slate-700 uppercase">
              Job List : <span className=" font-bold">*</span>
            </label>
            <div className="md:col-span-2">
              <select 
                className="gov-input w-full cursor-pointer"
                value={formData.jobId}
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

          {/* 2. Upload Type Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <label className="text-xs font-black text-slate-700 uppercase">
              Upload Type : <span className="text-red-600 font-bold">*</span>
            </label>
            <div className="md:col-span-2">
              <select 
                className="gov-input w-full cursor-pointer " 
                value={formData.uploadType}
                onChange={(e) => handleInputChange('uploadType', e.target.value)}
                required
              >
                <option value="">Select</option>
                {uploadTypeOptions.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* 3. File Upload Field */}
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <label className="text-xs font-black text-slate-700 uppercase">
              Upload Data : <span className="text-red-600 font-bold">*</span>
            </label>
            <div className="md:col-span-2">
              <input 
                type="file" 
                className="gov-input w-full file:mr-4 file:py-1 file:px-4 file:rounded-sm file:border-0 file:text-xs file:font-black file:bg-slate-200 file:text-slate-700 hover:file:bg-slate-300"
                onChange={(e) => handleInputChange('file', e.target.files[0])}
                required
              />
              <p className="text-[13px] font-bold text-red-500 mt-1 uppercase italic">Supported formats: .xlsx, xls only</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-100">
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

export default UploadDataForm;