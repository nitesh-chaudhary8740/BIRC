// File-path: src/components/admin/admin-home/apperentice-jobs-list/ListFooterControls.jsx
import React from 'react';
import { useApprenticeJobsList } from '../../../../hooks/admin/admin-home/useApprenticeJobsList';


const UpComingListFooterControls = () => {
  const { currentPage, totalPages, selectedJobIds, actions } = useApprenticeJobsList();
  const isSelectionEmpty = selectedJobIds.length === 0;

  return (
    <div className="mt-6">
      {/* Footer Batch Actions */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button 
          disabled={isSelectionEmpty}
          onClick={actions.approveSelected}
          className={`px-4 py-1.5 text-white text-xs font-bold rounded-sm uppercase transition-all ${isSelectionEmpty ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-700 hover:bg-green-800 cursor-pointer shadow-md'}`}
        >
          Approve
        </button>
        <button 
          disabled={isSelectionEmpty}
          onClick={actions.blockSelected}
          className={`px-4 py-1.5 text-white text-xs font-bold rounded-sm uppercase transition-all ${isSelectionEmpty ? 'bg-gray-400 cursor-not-allowed' : 'bg-mdl-blue hover:bg-mdl-navy cursor-pointer shadow-md'}`}
        >
          Block
        </button>
        <button 
          disabled={isSelectionEmpty}
          onClick={actions.deleteSelected}
          className={`px-4 py-1.5 text-white text-xs font-bold rounded-sm uppercase transition-all ${isSelectionEmpty ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 cursor-pointer shadow-md'}`}
        >
          Delete
        </button>
      </div>

      {/* Pagination Controls */}
      <div className="pagination-container select-none">
        <button 
          onClick={actions.goToFirstPage}
          disabled={currentPage === 1}
          className="pagination-btn disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          First
        </button>
        <button 
          onClick={actions.goToPrevPage}
          disabled={currentPage === 1}
          className="pagination-btn disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          «
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button 
            key={i + 1}
            onClick={() => actions.handlePageClick(i + 1)}
            className={`pagination-btn cursor-pointer ${currentPage === i + 1 ? 'pagination-btn-active' : ''}`}
          >
            {i + 1}
          </button>
        ))}

        <button 
          onClick={actions.goToNextPage}
          disabled={currentPage === totalPages}
          className="pagination-btn disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          »
        </button>
        <button 
          onClick={actions.goToLastPage}
          disabled={currentPage === totalPages}
          className="pagination-btn px-4 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          Last
        </button>
      </div>
      
     
    </div>
  );
};

export default UpComingListFooterControls;