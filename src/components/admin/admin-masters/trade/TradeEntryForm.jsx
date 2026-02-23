// File-path: src/components/admin/admin-masters/trade/TradeEntryForm.jsx
import React, { useState } from 'react';

const TradeEntryForm = () => {
  const [formData, setFormData] = useState({ education: '', trade: '', duration: '1' });

  const eduOptions = ["SSC", "I.T.I", "VIII", "Graduate", "Diploma", "Instructor On-contract", "Center of Excellence"];
  const durationOptions = ["1", "1 Year & 3 Months", "2", "3"];

  return (
    <div className="gov-table-container mb-8 animate-fadeIn">
      <div className="bg-mdl-navy text-white px-4 py-2 text-xs font-black uppercase tracking-widest">
        Add Trade
      </div>
      <div className="p-6 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          {/* Select Education */}
          <div className="space-y-1">
            <label className="gov-label uppercase text-[11px]">Select Education *</label>
            <select 
              className="gov-input cursor-pointer"
              value={formData.education}
              onChange={(e) => setFormData({...formData, education: e.target.value})}
            >
              <option value="">Select</option>
              {eduOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>

          {/* Enter Trade */}
          <div className="space-y-1">
            <label className="gov-label uppercase text-[11px]">Enter Trade *</label>
            <input 
              type="text" 
              className="gov-input" 
              placeholder="e.g. Mechanical Engg."
              value={formData.trade}
              onChange={(e) => setFormData({...formData, trade: e.target.value})}
            />
          </div>

          {/* Trade Duration */}
          <div className="space-y-1">
            <label className="gov-label uppercase text-[11px]">Trade Duration *</label>
            <select 
              className="gov-input cursor-pointer"
              value={formData.duration}
              onChange={(e) => setFormData({...formData, duration: e.target.value})}
            >
              {durationOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>

          {/* Add Button */}
          <button className="px-6 py-2 bg-mdl-blue text-white text-xs font-bold rounded-sm hover:bg-mdl-navy transition-all shadow-md uppercase h-9.5">
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default TradeEntryForm;