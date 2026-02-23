// File-path: src/contexts/admin/ApprenticeJobsListContext.js
import { createContext } from 'react';

const initialValue = {
  jobs: [],
  currentPage: 1,
  totalPages: 1,
  searchTerm: "",
  selectedJobIds: [],
  totalCount: 0,
  // Function placeholders
  actions: {
    handleSearch: (term) => {term},
    toggleSelectJob: (id) => {id},
    toggleSelectAll: (isChecked) => {isChecked},
    approveSelected: () => {},
    blockSelected: () => {},
    deleteSelected: () => {},
    goToNextPage: () => {},
    goToPrevPage: () => {},
    goToFirstPage: () => {},
    goToLastPage: () => {},
    handlePageClick: (pageNumber) => {pageNumber}
  }
};

export const ApprenticeJobsListContext = createContext(initialValue);