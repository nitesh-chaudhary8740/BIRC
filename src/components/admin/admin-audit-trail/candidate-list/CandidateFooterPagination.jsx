// File-path: src/components/admin/admin-audit-trail/candidate-list/CandidateFooterPagination.jsx
import React from 'react';

const CandidateFooterPagination = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const pages = [];
    // Start the list at the current page
    let startPage = currentPage;
    
    // Ensure we always show 5 numbers if possible
    // If we are near the end, we slide the window back
    if (startPage + 4 > totalPages) {
      startPage = Math.max(1, totalPages - 4);
    }

    const endPage = Math.min(totalPages, startPage + 4);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="mt-6 flex items-center justify-center gap-1 font-bold text-[11px] uppercase tracking-tighter">
      {/* First Button */}
      <button 
        disabled={currentPage === 1}
        onClick={() => onPageChange(1)}
        className="px-2 py-1 border border-mdl-blue text-mdl-blue hover:bg-mdl-blue hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition-all"
      >
        First
      </button>

      {/* Previous Button */}
      <button 
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-2 py-1 border border-mdl-blue text-mdl-blue hover:bg-mdl-blue hover:text-white disabled:opacity-30 transition-all"
      >
        {"<<"}
      </button>

      {/* Numeric Pages */}
      {getPageNumbers().map(num => (
        <button
          key={num}
          onClick={() => onPageChange(num)}
          className={`w-8 py-1 border transition-all ${currentPage === num 
            ? 'bg-red-600 border-red-600 text-white shadow-inner' 
            : 'border-mdl-blue text-mdl-blue hover:bg-slate-100'}`}
        >
          {num}
        </button>
      ))}

      {/* Ellipsis for many pages */}
      {totalPages > 5 && (currentPage + 4) < totalPages && (
        <span className="px-2 text-mdl-navy font-black">...</span>
      )}

      {/* Next Button */}
      <button 
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-2 py-1 border border-mdl-blue text-mdl-blue hover:bg-mdl-blue hover:text-white disabled:opacity-30 transition-all"
      >
        {">>"}
      </button>

      {/* Last Button */}
      <button 
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(totalPages)}
        className="px-2 py-1 border border-mdl-blue text-mdl-blue hover:bg-mdl-blue hover:text-white disabled:opacity-30 transition-all"
      >
        Last
      </button>
    </div>
  );
};

export default CandidateFooterPagination;