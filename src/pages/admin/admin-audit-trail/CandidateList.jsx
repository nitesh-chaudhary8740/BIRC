// File-path: src/pages/admin/admin-audit-trail/CandidateList.jsx
import React, { useState } from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';
import CandidateHeaderControls from '../../../components/admin/admin-audit-trail/candidate-list/CandidateHeaderControls';
import CandidateTable from '../../../components/admin/admin-audit-trail/candidate-list/CandidateTable';
import CandidateFooterPagination from '../../../components/admin/admin-audit-trail/candidate-list/CandidateFooterPagination';

const CandidateList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 100; // Example total pages

  // Mock data matching the screenshot content
  const mockCandidates = Array(20).fill({
    username: "174114",
    name: "MR. UTTAM SDFZX VERMA",
    dob: "13/05/1998",
    gender: "Male",
    email: "roshan1234@mailinator.com",
    altEmail: "",
    mobile: "7290828610",
    status: "No"
  });

  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      <PageTitleAndTimer title="Registration List" />

      <div className="mt-4 bg-white shadow-md border border-gray-300">
        <div className="bg-mdl-navy text-white px-4 py-1 text-xs font-black uppercase tracking-widest">
          List 
        </div>
        
        <div className="p-4">
          <CandidateHeaderControls onSearch={(val) => console.log(val)} />
          
          <CandidateTable data={mockCandidates} />

          <CandidateFooterPagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
        onPageChange={(p) =>{ setCurrentPage(p)
            window.scrollTo(120,85)
        }} 
          />
        </div>
      </div>
    </div>
  );
};

export default CandidateList;