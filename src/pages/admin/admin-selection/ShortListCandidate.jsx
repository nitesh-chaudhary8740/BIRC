// File-path: src/pages/admin/admin-selection/ShortListCandidate.jsx
import React from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';
import ShortListCandidateForm from '../../../components/admin/admin-selection/shortlist/ShortListCandidateForm';

const ShortListCandidate = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      <PageTitleAndTimer title="Shortlist Candidate" />

      <div className="mt-8">
        <ShortListCandidateForm />
      </div>
    </div>
  );
};

export default ShortListCandidate;