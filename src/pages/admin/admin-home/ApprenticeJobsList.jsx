// File-path: src/pages/admin/admin-home/ApprenticeJobsList.jsx
import React, { useState } from 'react';
import { apprenticeJobsData } from '../../../data/admin/apprenticeJobsData.js';
import ListHeaderControls from '../../../components/admin/admin-home/apperentice-jobs-list/ListHeaderControls';
import ListFooterControls from '../../../components/admin/admin-home/apperentice-jobs-list/ListFooterControls';
import JobsTable from '../../../components/admin/admin-home/apperentice-jobs-list/JobsTable';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer.jsx';


const ApprenticeJobsList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const recordsPerPage = 20; // As per your requirement

  // Filter logic for the search bar
  const filteredData = apprenticeJobsData.filter(job => 
    job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.adReferenceNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredData.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(filteredData.length / recordsPerPage);

  return (
    <div className="p-4 max-w-400 mx-auto animate-fadeIn">
      <PageTitleAndTimer title={"Job List"}/>
      {/* Section 1: Header & Control Buttons */}
      <ListHeaderControls
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
      />

      {/* Section 2: Table Content */}
      <div className="gov-table-container mt-4">
        <JobsTable jobs={currentRecords} />
      </div>

      {/* Section 3: Footer & Pagination */}
      <ListFooterControls 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />
    </div>
  );
};

export default ApprenticeJobsList;