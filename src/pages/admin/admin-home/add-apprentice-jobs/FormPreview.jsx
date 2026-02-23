// File-path: src/components/admin/admin-home/add-apprentice-jobs/FormPreview.jsx
import React from 'react';
import { useAddApprenticeJobs } from '../../../../hooks/admin/admin-home/useAddApprenticeJobs';

// --- HELPER COMPONENTS (Declared outside to prevent re-creation on render) ---

const SectionTitle = ({ title }) => (
  <h3 className="bg-slate-800 text-white px-4 py-2 text-sm font-black uppercase tracking-widest mb-4">
    {title}
  </h3>
);

const DataItem = ({ label, value }) => (
  <div className="flex flex-col border-b border-slate-100 py-2">
    <span className="text-[10px] font-bold text-slate-500 uppercase">{label}</span>
    <span className="text-sm font-medium text-slate-800">{value || '—'}</span>
  </div>
);

// --- MAIN PREVIEW COMPONENT ---

const FormPreview = ({ onBack }) => {
  const { formData } = useAddApprenticeJobs();

  return (
    <div className="bg-white shadow-2xl rounded-sm overflow-hidden animate-fadeIn pb-20">
      {/* Top Banner */}
      <div className="bg-mdl-navy p-6 flex justify-between items-center text-white">
        <div>
          <h2 className="text-xl font-black uppercase italic">Job Post Draft Preview</h2>
          <p className="text-[10px] opacity-70">Review all details before publishing</p>
        </div>
        <button 
          onClick={onBack}
          className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded text-xs font-bold uppercase transition-all"
        >
          Back to Editor
        </button>
      </div>

      <div className="p-8 space-y-12">
        {/* 1. Basic Info */}
        <section>
          <SectionTitle title="1. Basic Information" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <DataItem label="Reference No" value={formData.basicInfo.advRefNo} />
            <DataItem label="Group Name" value={formData.basicInfo.groupName} />
            <DataItem label="Post Name" value={formData.basicInfo.postName} />
            <DataItem label="Opening" value={`${formData.basicInfo.dateOpening} ${formData.basicInfo.timeOpening}`} />
            <DataItem label="Closing" value={`${formData.basicInfo.dateClosing} ${formData.basicInfo.timeClosing}`} />
          </div>
        </section>

        {/* 2. Qualifying & Categories */}
        <section>
          <SectionTitle title="2. Qualifying & Categories" />
          <div className="mb-6 grid grid-cols-2 gap-4">
            <DataItem label="Total Posts" value={formData.qualifyingRequirements.totalPosts} />
            <DataItem label="Age Reckoned As On" value={formData.qualifyingRequirements.ageLimit.reckonedAsOn} />
          </div>
          
          <div className="overflow-x-auto border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 font-bold uppercase border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="p-3">Category</th>
                  <th className="p-3">Posts</th>
                  <th className="p-3">Age Relax</th>
                  <th className="p-3">Min Marks</th>
                  <th className="p-3">Fees</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {Object.entries(formData.qualifyingRequirements.categories)
                  // .filter(([_, data]) => data.selected)
                  .map(([name, data]) => (
                    <tr key={name} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-mdl-blue">{name}</td>
                      <td className="p-3">{data.posts}</td>
                      <td className="p-3">{data.ageRelax} Yrs</td>
                      <td className="p-3">{data.minMarks}%</td>
                      <td className="p-3 font-bold">₹{data.fees}</td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Education Criteria */}
        <section>
          <SectionTitle title="3. Educational Criteria" />
          <div className="space-y-4">
            {Object.entries(formData.education.selectedLevels)
              .filter(([_, data]) => data.isMandatory)
              .map(([lvl, data]) => (
                <div key={lvl} className="border border-slate-200 p-4 rounded-sm bg-slate-50/50">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-mdl-blue text-white px-3 py-1 text-[10px] font-black uppercase rounded-sm">{lvl}</span>
                    <span className="text-[10px] font-bold text-slate-400">QUALIFICATION ACTIVE</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 block mb-2 underline decoration-mdl-gold underline-offset-4">SELECTED TRADES</span>
                      <div className="flex flex-wrap gap-2">
                        {data.trades.filter(t => t.isSelected).length > 0 ? (
                          data.trades.filter(t => t.isSelected).map(t => (
                            <span key={t.tradeName} className="bg-white border border-slate-200 px-2 py-1 rounded text-[10px] font-bold text-slate-700">
                              {t.tradeName}
                            </span>
                          ))
                        ) : <span className="text-[10px] italic text-slate-400">All Trades Applicable</span>}
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 block mb-2 underline decoration-mdl-gold underline-offset-4">STUDY MODES</span>
                      <div className="flex flex-wrap gap-2">
                        {data.modes.filter(m => m.isSelected).map(m => (
                          <span key={m.modeName} className="bg-mdl-navy text-white px-2 py-1 rounded text-[10px] font-bold">
                            {m.modeName}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
            ))}
          </div>
        </section>

        {/* 4. Divisions & Center Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section>
            <SectionTitle title="4. Division Vacancies" />
            <div className="bg-slate-50 p-4 border border-slate-200">
              {formData.qualifyingRequirements.divisions.map((div, i) => (
                <div key={div.id || i} className="flex justify-between border-b border-slate-200 last:border-0 py-2 text-xs">
                  <span className="font-bold text-slate-600 uppercase">{div.divName || 'Generic'}</span>
                  <span className="font-black text-mdl-blue">{div.noOfPosts} Posts</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle title="5. Exam Centers" />
            <div className="flex flex-wrap gap-2 p-4 border border-slate-200 rounded-sm">
              {formData.testCenters.selectedCities.length > 0 ? (
                formData.testCenters.selectedCities.map(city => (
                  <span key={city} className="bg-white border-2 border-slate-200 px-3 py-1 rounded-sm text-[10px] font-black text-slate-700 uppercase">
                    {city}
                  </span>
                ))
              ) : <span className="text-xs italic text-slate-400">No centers assigned yet</span>}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default FormPreview;