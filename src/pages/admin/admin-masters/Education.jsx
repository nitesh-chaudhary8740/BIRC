// File-path: src/pages/admin/admin-masters/Education.jsx
import React from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';
import EducationList from '../../../components/admin/admin-masters/education/EducationList';

const Education = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      <PageTitleAndTimer title="Education" />

      <div className="mt-8">
        {/* Education Table Section */}
        <EducationList />
      </div>
    </div>
  );
};

export default Education;