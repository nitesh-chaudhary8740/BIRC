// File-path: src/components/admin/admin-masters/standard-comment/StandardCommentForm.jsx
import React from 'react';

const CommentForm = () => {
  return (
    <div className="gov-table-container animate-fadeIn">
      <div className="bg-mdl-navy text-white px-4 py-2 text-xs font-black uppercase tracking-widest">
        Add
      </div>
      <div className="p-6 bg-white flex flex-col md:flex-row gap-6 items-end">
        <div className="flex-1 space-y-1">
          <label className="gov-label uppercase text-[11px] font-bold">
            Enter Standard Comments <span className="text-red-600">*</span>
          </label>
          <input 
            type="text" 
            className="gov-input" 
            placeholder="e.g. Provisionally Eligible" 
          />
        </div>
        <button className="px-10 py-2 bg-mdl-blue text-white text-xs font-bold rounded-sm hover:bg-mdl-navy transition-all h-9.5 uppercase shadow-md">
          Add
        </button>
      </div>
    </div>
  );
};

export default CommentForm;