// File-path: src/pages/admin/admin-selection/UploadData.jsx
import React from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';
import UploadDataForm from '../../../components/admin/admin-selection/upload-data/UploadDataForm';

const UploadData = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      {/* Reusable Header that resets timer on navigation */}
      <PageTitleAndTimer title="Upload Data" />

      <div className="mt-8">
        <UploadDataForm />
      </div>

     
    </div>
  );
};

export default UploadData;