// File-path: src/pages/admin/admin-home/AddApprenticeJob.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import BasicInfoSection from '../../../components/admin/admin-home/add-apprentice-jobs/BasicInfoSection';
import Timer from '../../../components/common/Timer';
import QualifyingRequirementSection from '../../../components/admin/admin-home/add-apprentice-jobs/QualifyingRequirementSection';
import EducationSection from '../../../components/admin/admin-home/add-apprentice-jobs/EducationSection';
import TestCentersSection from '../../../components/admin/admin-home/add-apprentice-jobs/TestCentersSection';
import JobDescriptionSection from '../../../components/admin/admin-home/add-apprentice-jobs/JobDescriptionSection';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';

const AddApprenticeJobs = () => {
  const navigate = useNavigate(); // Initialize navigate
  const [openSection, setOpenSection] = useState('basic');

  const handleToggle = (sectionName) => {
    setOpenSection(openSection === sectionName ? null : sectionName);
  };

  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      {/* Header with Page Title and Session Timer */}
      {/* <div className="flex justify-between items-center mb-6 border-b-2 border-mdl-navy/20 pb-4">
        <div>
          <h2 className="text-2xl font-black text-mdl-navy uppercase tracking-tight">
            Job Post Management
          </h2>
        </div>
        <div className="flex flex-col items-end">
          <Timer />
        </div>
      </div> */}
      <PageTitleAndTimer title="Job Post Management"/>

      <div className="space-y-1">
        {/* 1. Basic Information Section */}
        <BasicInfoSection 
          isOpen={openSection === 'basic'} 
          toggle={() => handleToggle('basic')} 
        />

        {/* 2. Qualifying Requirements Section */}
        <QualifyingRequirementSection 
          isOpen={openSection === 'qualifying'} 
          toggle={() => handleToggle('qualifying')} 
        />

        {/* 3. Education Section */}
        <EducationSection 
          isOpen={openSection === 'education'} 
          toggle={() => handleToggle('education')} 
        />

        {/* 4. Test Centers Section */}
        <TestCentersSection
          isOpen={openSection === 'test-center'} 
          toggle={() => handleToggle('test-center')} 
        />

        {/* 5. Job Description & Documents Section */}
        <JobDescriptionSection
          isOpen={openSection === 'job-description'} 
          toggle={() => handleToggle('job-description')} 
        />
      </div>

      {/* Action Buttons */}
      <div className="mt-10 py-6 border-t border-gray-300 flex justify-center gap-6">
        <button 
          type="button"
          className="px-10 py-2.5 border-2 border-slate-400 text-slate-600 font-bold rounded-sm hover:bg-slate-100 transition-all uppercase text-xs tracking-widest"
        >
          Reset Form
        </button>
        
        <button 
          type="button"
          onClick={() => navigate('/admin/apprentice/job-post/preview')} // Navigate to preview route
          className="px-10 py-2.5 bg-mdl-gold text-mdl-navy font-black rounded-sm shadow-md hover:bg-yellow-500 transition-all uppercase text-xs tracking-widest border-b-4 border-yellow-700 active:border-b-0 active:translate-y-1"
        >
          Preview Job Post
        </button>

        <button 
          type="button"
          className="px-10 py-2.5 bg-mdl-blue text-white font-black rounded-sm shadow-md hover:bg-mdl-navy transition-all uppercase text-xs tracking-widest"
        >
          Save & Publish
        </button>
      </div>

      <div className="mt-4 text-center">
        <p className="text-[10px] text-gray-400 font-medium uppercase">
          Note: Fields marked with <span className="text-red-600">*</span> are mandatory for submission.
        </p>
      </div>
    </div>
  );
};

export default AddApprenticeJobs;