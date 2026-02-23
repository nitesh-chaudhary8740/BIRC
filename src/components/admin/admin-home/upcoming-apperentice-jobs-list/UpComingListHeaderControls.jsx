// File-path: src/components/admin/admin-home/apperentice-jobs-list/ListHeaderControls.jsx
import React from 'react';
import { useApprenticeJobsList } from '../../../../hooks/admin/admin-home/useApprenticeJobsList';


const UpComingListHeaderControls = () => {
  const { searchTerm, selectedJobIds, actions } = useApprenticeJobsList();
  const isSelectionEmpty = selectedJobIds.length === 0;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-black text-slate-800 uppercase border-b-2 border-mdl-navy pb-1 inline-block">
        Upcoming Jobs List
      </h2>

      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-3 border border-gray-300 shadow-sm">
        {/* Shared Action Buttons */}
        <div className="flex gap-2">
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

        {/* Search Control */}
        <div className="flex items-center gap-2">
          <input 
            type="text" 
            placeholder="Enter Job Title and Search..." 
            className="gov-input w-64 md:w-80"
            value={searchTerm}
            onChange={(e) => actions.handleSearch(e.target.value)}
          />
          <button className="px-6 py-2 bg-mdl-blue text-white text-xs font-bold rounded-sm hover:bg-mdl-navy uppercase cursor-pointer transition-colors">
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpComingListHeaderControls;