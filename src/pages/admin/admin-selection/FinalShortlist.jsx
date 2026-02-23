// File-path: src/pages/admin/admin-selection/FinalShortlist.jsx
import React from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';
import FinalShortlistForm from '../../../components/admin/admin-selection/final-shortlisted/FinalShortlistForm';


const FinalShortlist = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      {/* Resets timer on navigation just like UploadData */}
      <PageTitleAndTimer title="Final Shortlist" />

      <div className="mt-8">
        <FinalShortlistForm />
      </div>

      {/* Placeholder for Results Table - could be added later */}
      <div className="mt-8 text-center">
        <p className="text-[10px] text-gray-400 font-medium uppercase italic">
          Enter filters above to view the candidate shortlist.
        </p>
      </div>
    </div>
  );
};

export default FinalShortlist;