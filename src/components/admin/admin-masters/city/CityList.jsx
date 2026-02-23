// File-path: src/components/admin/admin-masters/city/CityList.jsx
import React, { useState } from 'react';
import CandidateFooterPagination from '../../admin-audit-trail/candidate-list/CandidateFooterPagination';

const CityList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  const handlePageChange = (p) => {
    setCurrentPage(p);
    window.scrollTo(120, 85);
  };

  const cityData = [
    { id: 1, city: "eqrwer", state: "Andhra Pradesh", status: "APP" },
    { id: 2, city: "erwr", state: "Bihar", status: "APP" },
    { id: 3, city: "fsgffgh", state: "Delhi", status: "APP" },
    { id: 4, city: "test", state: "Gujarat", status: "APP" },
    { id: 5, city: "Raichur", state: "Karnataka", status: "APP" },
    { id: 6, city: "Ranchi", state: "Jharkhand", status: "APP" },
    { id: 7, city: "Deoria", state: "Uttar Pradesh", status: "APP" },
    { id: 8, city: "ASANSOL", state: "West Bengal", status: "APP" },
    { id: 9, city: "Unnao", state: "Uttar Pradesh", status: "APP" },
    { id: 10, city: "Bareilly", state: "Uttar Pradesh", status: "APP" },
  ];

  return (
    <div className="gov-table-container">
      <div className="bg-mdl-navy text-white px-4 py-2 text-xs font-black uppercase tracking-widest border-b border-white/20">
        List
      </div>
      
      <div className="p-3 bg-gray-50 flex flex-wrap gap-2 border-b border-gray-200">
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy transition-all">Approve</button>
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy transition-all">Block</button>
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy transition-all">Delete</button>
        <span className="ml-auto text-[11px] font-bold text-slate-500 self-center">
          1056 Records Found.
        </span>
      </div>

      <div className="overflow-x-auto bg-white p-px">
        <table className="gov-table">
          <thead className="gov-table-thead">
            <tr className="border-t border-white/10">
              <th className="gov-table-th w-10"><input type="checkbox" className="cursor-pointer" /></th>
              <th className="gov-table-th w-16">Sr.No</th>
              <th className="gov-table-th text-left">City Name</th>
              <th className="gov-table-th text-left">State Name</th>
              <th className="gov-table-th w-24">Status</th>
              <th className="gov-table-th w-24">Edit</th>
            </tr>
          </thead>
          <tbody>
            {cityData.map((item) => (
              <tr key={item.id} className="gov-table-tr text-center">
                <td className="gov-table-td"><input type="checkbox" className="cursor-pointer" /></td>
                <td className="gov-table-td font-bold text-slate-600">{item.id}</td>
                <td className="gov-table-td text-left font-medium">{item.city}</td>
                <td className="gov-table-td text-left font-medium">{item.state}</td>
                <td className="gov-table-td"><span className="badge-app">{item.status}</span></td>
                <td className="gov-table-td"><button className="btn-table-action">Edit</button></td>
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

export default CityList;