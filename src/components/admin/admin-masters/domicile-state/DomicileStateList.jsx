// File-path: src/components/admin/admin-masters/domicile-state/DomicileStateList.jsx
import React, { useState } from 'react';
import CandidateFooterPagination from '../../admin-audit-trail/candidate-list/CandidateFooterPagination';

const DomicileStateList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 4; // Matching the 1-4 pagination seen in the screenshot

  const handlePageChange = (p) => {
    setCurrentPage(p);
    // Explicitly using requested coordinates
    window.scrollTo(120, 85);
  };

  const stateData = [
    { id: 1, name: "Andaman and Nicobar", status: "APP" },
    { id: 2, name: "Andhra Pradesh", status: "APP" },
    { id: 3, name: "Arunachal Pradesh", status: "APP" },
    { id: 4, name: "Assam", status: "APP" },
    { id: 5, name: "Bihar", status: "APP" },
    { id: 6, name: "Chandigarh", status: "APP" },
    { id: 7, name: "Chhattisgarh", status: "APP" },
    { id: 8, name: "Dadra and Nagar Haveli", status: "APP" },
    { id: 9, name: "Daman and Diu", status: "APP" },
    { id: 10, name: "Goa", status: "BLK" }, // BLK status from screenshot
  ];

  return (
    <div className="gov-table-container animate-fadeIn">
      <div className="bg-mdl-navy text-white px-4 py-2 text-xs font-black uppercase tracking-widest border-b border-white/20">
        List
      </div>

      {/* Bulk Actions */}
      <div className="p-3 bg-gray-50 flex gap-2 border-b border-gray-200">
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy transition-all">Approve</button>
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy transition-all">Block</button>
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy transition-all">Delete</button>
      </div>

      <div className="overflow-x-auto bg-white p-px">
        <table className="gov-table">
          <thead className="gov-table-thead">
            <tr className="border-t border-white/10">
              <th className="gov-table-th w-10"><input type="checkbox" className="cursor-pointer" /></th>
              <th className="gov-table-th w-16">Sr.No</th>
              <th className="gov-table-th">Domicile State</th>
              <th className="gov-table-th w-24">Status</th>
              <th className="gov-table-th w-24">Edit</th>
            </tr>
          </thead>
          <tbody>
            {stateData.map((item) => (
              <tr key={item.id} className="gov-table-tr text-center">
                <td className="gov-table-td"><input type="checkbox" className="cursor-pointer" /></td>
                <td className="gov-table-td font-bold text-slate-600">{item.id}</td>
                <td className="gov-table-td text-left font-medium">{item.name}</td>
                <td className="gov-table-td">
                  <span className={item.status === 'APP' ? 'badge-app' : 'badge-blk'}>
                    {item.status}
                  </span>
                </td>
                <td className="gov-table-td">
                  <button className="btn-table-action">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <CandidateFooterPagination 
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default DomicileStateList;