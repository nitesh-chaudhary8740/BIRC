// File-path: src/components/admin/admin-home/add-apprentice-jobs/EducationSection.jsx
import React from 'react';
import { useAddApprenticeJobs } from '../../../../hooks/admin/admin-home/useAddApprenticeJobs';

const EducationSection = ({ isOpen, toggle }) => {
  const { formData, updateField } = useAddApprenticeJobs();
  const { selectedLevels, otherInfo } = formData.education;

  const handleToggle = (level, field, index = null) => {
    const updatedLevels = { ...selectedLevels };
    const levelData = updatedLevels[level];

    if (field === 'isMandatory') {
      const newState = !levelData.isMandatory;
      levelData.isMandatory = newState;

      // CLEAR DATA: If unchecking, reset all trades and modes to isSelected: false
      if (!newState) {
        levelData.trades = levelData.trades.map(t => ({ ...t, isSelected: false }));
        levelData.modes = levelData.modes.map(m => ({ ...m, isSelected: false }));
      }
    } else if (index !== null) {
      // Toggle specific trade or mode
      levelData[field][index].isSelected = !levelData[field][index].isSelected;
    }
    
    updateField('education', 'selectedLevels', updatedLevels);
  };

  const headerCell = "bg-mdl-blue text-white p-1 text-[11px] font-bold border-r border-white/20";

  return (
    <div className="mb-2 shadow-sm border border-slate-300">
      <button type="button" onClick={toggle} className="section-header-bar">
        <span>Educational Qualification</span>
        <span className={isOpen ? 'rotate-180' : ''}>▼</span>
      </button>

      {isOpen && (
        <div className="p-4 bg-white animate-fadeIn text-slate-800">
          {/* Level Selection Bar */}
          <div className="flex flex-wrap gap-4 mb-4 p-3 bg-slate-50 border border-slate-200 rounded-sm">
            <span className="text-[11px] font-bold uppercase text-slate-500">Enable Education Levels:</span>
            {Object.keys(selectedLevels).map(lvl => (
              <label key={lvl} className="flex items-center gap-2 cursor-pointer text-[11px] font-bold">
                <input 
                  type="checkbox" 
                  checked={selectedLevels[lvl].isMandatory} 
                  onChange={() => handleToggle(lvl, 'isMandatory')}
                  className="w-4 h-4 accent-mdl-blue"
                /> {lvl}
              </label>
            ))}
          </div>

          {/* Table Container */}
          <div className="border border-slate-300 mb-4 overflow-hidden rounded-sm">
            <div className="grid grid-cols-[1fr_1.5fr_1fr] text-center">
              <div className={headerCell}>Education</div>
              <div className={headerCell}>Trade</div>
              <div className={headerCell}>Mode</div>
            </div>

            {/* Render Rows only if checked */}
            {Object.keys(selectedLevels).map(lvl => selectedLevels[lvl].isMandatory && (
              <div key={lvl} className="grid grid-cols-[1fr_1.5fr_1fr] border-t border-slate-300 min-h-30 animate-fadeIn">
                
                {/* Education Level Column */}
                <div className="p-4 border-r border-slate-200 bg-gray-50/30 flex flex-col items-center pt-6">
                  <span className="text-xs font-black text-mdl-blue border-b-2 border-mdl-blue pb-1 uppercase">
                    {lvl}
                  </span>
                  <button 
                    onClick={() => handleToggle(lvl, 'isMandatory')}
                    className="mt-4 text-[9px] text-red-500 font-bold uppercase hover:underline"
                  >
                    Remove
                  </button>
                </div>

                {/* Trade Selection Column */}
                <div className="border-r border-slate-200">
                  <div className="divide-y divide-slate-100">
                    {selectedLevels[lvl].trades.length > 0 ? (
                      selectedLevels[lvl].trades.map((t, idx) => (
                        <label key={t.tradeName} className="flex items-center gap-2 p-2 hover:bg-blue-50/50 cursor-pointer text-[10px] font-bold">
                          <input 
                            type="checkbox" 
                            checked={t.isSelected}
                            onChange={() => handleToggle(lvl, 'trades', idx)}
                            className="w-3.5 h-3.5 accent-mdl-blue"
                          /> {t.tradeName}
                        </label>
                      ))
                    ) : (
                      <div className="p-4 text-[10px] italic text-slate-400 text-center">
                        No specific trades listed for {lvl}
                      </div>
                    )}
                  </div>
                </div>

                {/* Mode Selection Column */}
                <div className="bg-gray-50/30">
                  <div className="p-4 space-y-3">
                    {selectedLevels[lvl].modes.map((m, idx) => (
                      <label key={m.modeName} className="flex items-center gap-2 cursor-pointer text-[10px] font-bold">
                        <input 
                          type="checkbox" 
                          checked={m.isSelected}
                          onChange={() => handleToggle(lvl, 'modes', idx)}
                          className="w-3.5 h-3.5 accent-mdl-blue"
                        /> {m.modeName}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Empty State Message */}
            {Object.values(selectedLevels).every(lvl => !lvl.isMandatory) && (
              <div className="p-12 text-center bg-slate-50 border-t border-slate-300">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  No education level active. Enable a level above to configure trades.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6">
            <label className="gov-label">Additional Educational Information</label>
            <textarea 
              value={otherInfo}
              onChange={(e) => updateField('education', 'otherInfo', e.target.value)}
              className="gov-input min-h-20 resize-none"
              placeholder="Enter any additional criteria..."
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default EducationSection;