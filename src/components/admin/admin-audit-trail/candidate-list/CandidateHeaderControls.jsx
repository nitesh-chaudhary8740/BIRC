// File-path: src/components/admin/admin-audit-trail/candidate-list/CandidateHeaderControls.jsx
import React, { useState } from 'react';

const CandidateHeaderControls = ({ onSearch }) => {
  const [searchConfig, setSearchConfig] = useState({
    criteria: '',
    value: ''
  });

  const searchOptions = [
    "Job Registration No",
    "First Name",
    "Email ID",
    "Username"
  ];

  return (
    <div className="bg-white p-4 border border-gray-300 shadow-sm mb-4 animate-fadeIn">
      <div className="flex flex-wrap items-center gap-4">
        <label className="text-xs font-black text-slate-700 uppercase">
          Search with :
        </label>
        
        <select 
          className="gov-input w-48"
          value={searchConfig.criteria}
          onChange={(e) => setSearchConfig({ ...searchConfig, criteria: e.target.value })}
        >
          <option value="">Select</option>
          {searchOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>

        <input 
          type="text"
          className="gov-input flex-1 min-w-50"
          value={searchConfig.value}
          onChange={(e) => setSearchConfig({ ...searchConfig, value: e.target.value })}
        />

        <button 
          onClick={() => onSearch(searchConfig)}
          className="px-8 py-2 bg-mdl-navy text-white text-xs font-black rounded-sm hover:bg-blue-900 transition-colors uppercase"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default CandidateHeaderControls;