// File-path: src\components\admin\admin-home\add-apprentice-jobs\QualifyingRequirementSection.jsx
import React from 'react';
import { useAddApprenticeJobs } from '../../../../hooks/admin/admin-home/useAddApprenticeJobs';

const QualifyingRequirementSection = ({ isOpen, toggle }) => {
  const { formData, updateField } = useAddApprenticeJobs();
  const data = formData.qualifyingRequirements;

  const categoryKeys = [
    'General', 'OBC(CL)', 'OBC(NCL)', 'SC', 'ST', 'EWS', 'SEBC', 'VH', 'HH', 'OH', 'Physical Disability'
  ];

  const handleCategoryChange = (catName, field, value) => {
    updateField('qualifyingRequirements', 'categories', {
      [catName]: { ...data.categories[catName], [field]: value }
    });
  };

  const handleDivisionChange = (id, field, value) => {
    const updated = data.divisions.map(d => d.id === id ? { ...d, [field]: value } : d);
    updateField('qualifyingRequirements', 'divisions', updated);
  };

  const addDivision = () => {
    const lastDiv = data.divisions[data.divisions.length - 1];
    if (lastDiv && (!lastDiv.divName || !lastDiv.noOfPosts)) {
      alert("Please fill the current division details before adding a new one.");
      return;
    }
    updateField('qualifyingRequirements', 'divisions', [
      ...data.divisions,
      { id: Date.now(), divName: '', noOfPosts: '' }
    ]);
  };

  const removeDivision = (id) => {
    if (data.divisions.length > 1) {
      updateField('qualifyingRequirements', 'divisions', data.divisions.filter(d => d.id !== id));
    }
  };

  const headerClass = "p-2 border-r border-white last:border-0 text-center text-[10px] md:text-xs font-bold uppercase";

  return (
    <div className="mb-2 shadow-sm border border-slate-300">
      <button 
        type="button" 
        onClick={toggle} 
        className="section-header-bar"
      >
        <span>Qualifying Requirements, Category, Age</span>
        <span className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="p-6 bg-white animate-fadeIn">
          {/* Total Posts */}
          <div className="flex items-center gap-4 mb-6">
            <label className="gov-label mb-0 whitespace-nowrap">Total No. of Post <span className="text-red-600">*</span></label>
            <input 
              type="number" 
              value={data.totalPosts}
              onChange={(e) => updateField('qualifyingRequirements', 'totalPosts', e.target.value)}
              className="gov-input max-w-50" 
            />
          </div>

          {/* Category Table */}
          <div className="border border-gray-400 overflow-x-auto mb-8">
            <div className="min-w-200">
              <div className="grid grid-cols-[1.5fr_0.6fr_1fr_1fr_1.5fr_1fr] bg-mdl-blue text-white">
                <div className={headerClass}>Criteria</div>
                <div className={headerClass}>Select</div>
                <div className={headerClass}>No. of Post</div>
                <div className={headerClass}>Age Relaxation</div>
                <div className={headerClass}>Min Marks (%)</div>
                <div className={headerClass}>Fees (₹)</div>
              </div>

              {categoryKeys.map((cat) => (
                <div key={cat} className="grid grid-cols-[1.5fr_0.6fr_1fr_1fr_1.5fr_1fr] border-b border-gray-300 last:border-0 items-center bg-gray-50/50 hover:bg-white transition-colors">
                  <div className="p-2 text-xs font-bold text-slate-700 border-r border-gray-300">{cat}</div>
                  <div className="p-2 border-r border-gray-300 text-center">
                    <input 
                      type="checkbox" 
                      checked={data.categories[cat]?.selected || false}
                      onChange={(e) => handleCategoryChange(cat, 'selected', e.target.checked)}
                      className="w-4 h-4 accent-mdl-blue cursor-pointer"
                    />
                  </div>
                  <div className="p-2 border-r border-gray-300">
                    <input type="number" className="gov-input" value={data.categories[cat]?.posts || 0} onChange={(e) => handleCategoryChange(cat, 'posts', e.target.value)} />
                  </div>
                  <div className="p-2 border-r border-gray-300">
                    <input type="number" className="gov-input" value={data.categories[cat]?.ageRelax || 0} onChange={(e) => handleCategoryChange(cat, 'ageRelax', e.target.value)} />
                  </div>
                  <div className="p-2 border-r border-gray-300">
                    <input type="number" className="gov-input" value={data.categories[cat]?.minMarks || 0} onChange={(e) => handleCategoryChange(cat, 'minMarks', e.target.value)} />
                  </div>
                  <div className="p-2 flex items-center gap-1">
                    <span className="text-xs font-bold text-gray-500">₹</span>
                    <input type="number" className="gov-input" value={data.categories[cat]?.fees || 0} onChange={(e) => handleCategoryChange(cat, 'fees', e.target.value)} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Requirement for Division (Strictly English) */}
          <div className="mb-8 p-4 bg-slate-50 border border-slate-200 rounded-sm">
            <h3 className="text-xs font-bold uppercase text-mdl-blue mb-4">
              Requirement for Division <span className="text-red-600">*</span>
            </h3>
            
            <div className="space-y-3">
              {data.divisions.map((div) => (
                <div key={div.id} className="grid grid-cols-1 md:grid-cols-[2fr_1fr_40px] gap-3 items-end">
                  <div>
                    <label className="gov-label">Division Name</label>
                    <input 
                      type="text" 
                      value={div.divName}
                      onChange={(e) => handleDivisionChange(div.id, 'divName', e.target.value)}
                      className="gov-input" 
                      placeholder="Enter division name"
                    />
                  </div>
                  <div>
                    <label className="gov-label">No. of Post</label>
                    <input 
                      type="number" 
                      value={div.noOfPosts}
                      onChange={(e) => handleDivisionChange(div.id, 'noOfPosts', e.target.value)}
                      className="gov-input" 
                    />
                  </div>
                  <div className="flex justify-center">
                    <button 
                      type="button" 
                      onClick={() => removeDivision(div.id)}
                      className="h-9.5 w-full flex items-center justify-center text-red-500 hover:bg-red-50 rounded transition-colors"
                    >✕</button>
                  </div>
                </div>
              ))}
            </div>

            <button 
              type="button" 
              onClick={addDivision}
              className="mt-4 text-[11px] font-bold text-mdl-blue uppercase tracking-tight"
            >
              + Add Another Division
            </button>
          </div>

          {/* Age Limits Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 pt-4 border-t border-gray-200">
            <div>
              <label className="gov-label">Age to be reckoned as on <span className="text-red-600">*</span></label>
              <input 
                type="date" 
                value={data.ageLimit.reckonedAsOn}
                className="gov-input" 
                onChange={(e) => updateField('qualifyingRequirements', 'ageLimit', { reckonedAsOn: e.target.value })}
              />
            </div>
            <div>
              <label className="gov-label">Lower Age limit <span className="text-red-600">*</span></label>
              <input 
                type="number" 
                value={data.ageLimit.lowerLimit}
                className="gov-input" 
                onChange={(e) => updateField('qualifyingRequirements', 'ageLimit', { lowerLimit: e.target.value })}
              />
            </div>
            <div>
              <label className="gov-label">Upper Age limit (before relaxation) <span className="text-red-600">*</span></label>
              <input 
                type="number" 
                value={data.ageLimit.upperLimitBefore}
                className="gov-input" 
                onChange={(e) => updateField('qualifyingRequirements', 'ageLimit', { upperLimitBefore: e.target.value })}
              />
            </div>
            <div>
              <label className="gov-label">Upper Age limit (after Age relaxation) <span className="text-red-600">*</span></label>
              <input 
                type="number" 
                value={data.ageLimit.upperLimitAfter}
                className="gov-input" 
                onChange={(e) => updateField('qualifyingRequirements', 'ageLimit', { upperLimitAfter: e.target.value })}
              />
            </div>

            <div className="md:col-span-2">
              <label className="gov-label">Other Information</label>
              <textarea 
                value={data.otherInfo}
                onChange={(e) => updateField('qualifyingRequirements', 'otherInfo', e.target.value)}
                className="gov-input min-h-20 resize-none"
                placeholder="Enter any other details..."
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QualifyingRequirementSection;