// File-path: src/pages/admin/admin-home/ApprenticeJobsList.jsx
import React, { useState } from 'react';
import { apprenticeJobsData } from '../../../data/admin/apprenticeJobsData.js';

import UpComingListHeaderControls from '../../../components/admin/admin-home/upcoming-apperentice-jobs-list/UpComingListHeaderControls.jsx';
import UpComingListFooterControls from '../../../components/admin/admin-home/upcoming-apperentice-jobs-list/UpComingListFooterControls.jsx';
import UpComingJobsTable from '../../../components/admin/admin-home/upcoming-apperentice-jobs-list/UpComingJobsTable.jsx';


const UpComingApprenticeJobsList = () => {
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
      {/* Section 1: Header & Control Buttons */}
      <UpComingListHeaderControls
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
      />

      {/* Section 2: Table Content */}
      <div className="gov-table-container mt-4">
        <UpComingJobsTable jobs={currentRecords} />
      </div>

      {/* Section 3: Footer & Pagination */}
      <UpComingListFooterControls
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />
    </div>
  );
};

export default UpComingApprenticeJobsList;