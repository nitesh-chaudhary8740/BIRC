// File-path: src/components/admin/admin-home/apperentice-jobs-list/JobsTable.jsx
import React from 'react';
import { useApprenticeJobsList } from '../../../../hooks/admin/admin-home/useApprenticeJobsList';

const JobsTable = () => {
  const { jobs, selectedJobIds, actions } = useApprenticeJobsList();
  
  const isAllSelected = jobs.length > 0 && selectedJobIds.length === jobs.length;

  return (
    <div className="w-full overflow-x-auto bg-white border border-gray-300 shadow-sm">
      <table className="w-full border-collapse table-fixed">
        <thead className="bg-mdl-navy text-white text-[12px] uppercase tracking-tight">
          <tr>
            <th className="w-[30px] p-1 border-r border-white/10 text-center">
              <input 
                type="checkbox" 
                checked={isAllSelected} 
                onChange={(e) => actions.toggleSelectAll(e.target.checked)} 
                className="cursor-pointer h-4 w-4 align-middle" 
              />
            </th>
            <th className="w-[25px] px-0.5 py-2 border-r border-white/10 text-center">Sr. No.</th>
            <th className="w-[140px] px-2 py-2 border-r border-white/10 text-left leading-tight">Advertisement Reference No</th>
            <th className="w-[70px] px-2 py-2 border-r border-white/10 text-left leading-tight">Name of Group</th>
            <th className="w-[200px] px-2 py-2 border-r border-white/10 text-left leading-tight">Job Title</th>
            <th className="w-[55px] px-1 py-2 border-r border-white/10 text-center leading-tight">Posts Available</th>
            <th className="w-[90px] px-1 py-2 border-r border-white/10 text-center leading-tight">Job Posting Date</th>
            <th className="w-[90px] px-1 py-2 border-r border-white/10 text-center leading-tight">Last Date to Apply</th>
            <th className="w-[80px] px-1 py-2 border-r border-white/10 text-center leading-tight">Eligibility Comments</th>
            <th className="w-[65px] px-1 py-2 border-r border-white/10 text-center leading-tight">Total Response</th>
            <th className="w-[55px] px-1 py-2 border-r border-white/10 text-center leading-tight">Edit Action</th>
            <th className="w-[80px] px-1 py-2 border-r border-white/10 text-center leading-tight">View Advertisement</th>
            <th className="w-[65px] px-1 py-2 text-center leading-tight">Current Status</th>
          </tr>
        </thead>
        {/* Increased body text size to 13px for better visibility */}
        <tbody className="text-[13px]">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <tr key={job.id} className="border-b border-gray-200 hover:bg-slate-50 transition-colors">
                <td className="p-1 text-center border-r border-gray-200 align-middle">
                  <input 
                    type="checkbox" 
                    checked={selectedJobIds.includes(job.id)}
                    onChange={() => actions.toggleSelectJob(job.id)}
                    className="cursor-pointer h-4 w-4 align-middle"
                  />
                </td>
                
                <td className="px-0.5 py-3 text-center border-r border-gray-200 font-bold text-slate-600 align-middle">
                  {job.srNo}
                </td>
                
                <td className="px-2 py-3 border-r border-gray-200 uppercase break-words leading-tight font-medium">
                  {job.adReferenceNo}
                </td>
                
                <td className="px-2 py-3 border-r border-gray-200 uppercase break-words leading-tight">
                  {job.groupName}
                </td>
                
                <td className="px-2 py-3 border-r border-gray-200 font-bold text-mdl-navy break-words leading-tight">
                  {job.jobTitle}
                </td>
                
                <td className="px-1 py-3 text-center border-r border-gray-200 font-mono align-middle font-semibold">
                  {job.postsAvailable}
                </td>
                
                <td className="px-1 py-3 text-center border-r border-gray-200 align-middle leading-tight whitespace-nowrap">
                  {job.jobPostingDate}
                </td>
                
                <td className="px-1 py-3 text-center border-r border-gray-200 align-middle leading-tight whitespace-nowrap text-red-600 font-bold">
                  {job.lastDateToApply}
                </td>
                
                <td className="p-1 text-center border-r border-gray-200 align-middle">
                  <button className="bg-white border border-slate-300 text-slate-700 w-full py-1 rounded text-[11px] font-bold uppercase hover:bg-slate-100 transition-all">View</button>
                </td>

                <td className="p-1 text-center border-r border-gray-200 align-middle">
                  <button className="bg-mdl-blue text-white w-full py-1 rounded-sm text-[12px] font-black shadow-inner">
                    {job.responseCount}
                  </button>
                </td>

                <td className="p-1 text-center border-r border-gray-200 align-middle">
                  <button className="bg-amber-500 text-white w-full py-1 rounded-sm text-[11px] font-bold uppercase hover:bg-amber-600 shadow-sm transition-all">Edit</button>
                </td>

                <td className="p-1 text-center border-r border-gray-200 align-middle">
                  <button className="bg-mdl-navy text-white w-full py-1 rounded-sm text-[11px] font-bold uppercase hover:bg-black shadow-sm transition-all">View</button>
                </td>

                <td className="px-1 py-3 text-center align-middle">
                  <span className={`${job.status === "APP" ? "bg-green-600" : "bg-red-600"} text-white text-[11px] px-1 py-1 rounded font-black uppercase inline-block w-full text-center shadow-sm`}>
                    {job.status === "APP" ? "APP" : "BLK"}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="13" className="p-10 text-center text-slate-400 font-bold text-[16px] italic">
                No job records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default JobsTable;