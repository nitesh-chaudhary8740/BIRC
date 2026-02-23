// File-path: src/components/admin/admin-masters/domicile-state/DomicileStateEntryForm.jsx
import React, { useState } from 'react';

const DomicileStateEntryForm = () => {
  const [domicileState, setDomicileState] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Adding Domicile State:", domicileState);
  };

  return (
    <div className="gov-table-container mb-8 animate-fadeIn">
      <div className="bg-mdl-navy text-white px-4 py-2 text-xs font-black uppercase tracking-widest">
        Add
      </div>
      <form onSubmit={handleSubmit} className="p-6 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-end max-w-2xl">
          <div className="space-y-1">
            <label className="gov-label uppercase text-[11px]">
              Enter Domicile State <span className="text-red-600 font-black">*</span>
            </label>
            <input 
              type="text" 
              className="gov-input" 
              placeholder="e.g. Maharashtra"
              value={domicileState}
              onChange={(e) => setDomicileState(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit"
            className="px-8 py-2 bg-mdl-blue text-white text-xs font-bold rounded-sm hover:bg-mdl-navy transition-all shadow-md uppercase h-9.5"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default DomicileStateEntryForm;