// File-path: src/contexts/admin/admin-home/ApprenticeJobsListProvider.jsx
import React, { useState, useMemo, useCallback } from 'react';
import { ApprenticeJobsListContext } from './ApprenticeJobsListContext.js';
import { apprenticeJobsData } from '../../../data/admin/apprenticeJobsData.js';


export const ApprenticeJobsListProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedJobIds, setSelectedJobIds] = useState([]);
  const recordsPerPage = 20;

  // 1. Filtering Logic
  const filteredData = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return apprenticeJobsData.filter(job => 
      job.jobTitle.toLowerCase().includes(term) ||
      job.adReferenceNo.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  // 2. Pagination Logic
  const totalPages = Math.ceil(filteredData.length / recordsPerPage);
  const currentRecords = useMemo(() => {
    const start = (currentPage - 1) * recordsPerPage;
    return filteredData.slice(start, start + recordsPerPage);
  }, [filteredData, currentPage]);

  // 3. Action Implementations
  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  }, []);

  const toggleSelectJob = useCallback((id) => {
    setSelectedJobIds(prev => 
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]
    );
  }, []);

  const toggleSelectAll = useCallback((isChecked) => {
    setSelectedJobIds(isChecked ? currentRecords.map(job => job.id) : []);
  }, [currentRecords]);

  const approveSelected = useCallback(() => {
    console.log("Approving Job IDs:", selectedJobIds);
  }, [selectedJobIds]);

  const blockSelected = useCallback(() => {
    console.log("Blocking Job IDs:", selectedJobIds);
  }, [selectedJobIds]);

  const deleteSelected = useCallback(() => {
    console.log("Deleting Job IDs:", selectedJobIds);
  }, [selectedJobIds]);

  // 4. Pagination Controls
  const goToNextPage = () => currentPage < totalPages && setCurrentPage(p => p + 1);
  const goToPrevPage = () => currentPage > 1 && setCurrentPage(p => p - 1);
  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);

  const contextValue = {
    jobs: currentRecords,
    currentPage,
    totalPages,
    searchTerm,
    selectedJobIds,
    totalCount: filteredData.length,
    actions: {
      handleSearch,
      toggleSelectJob,
      toggleSelectAll,
      approveSelected,
      blockSelected,
      deleteSelected,
      goToNextPage,
      goToPrevPage,
      goToFirstPage,
      goToLastPage,
      handlePageClick: setCurrentPage
    }
  };

  return (
    <ApprenticeJobsListContext.Provider value={contextValue}>
      {children}
    </ApprenticeJobsListContext.Provider>
  );
};