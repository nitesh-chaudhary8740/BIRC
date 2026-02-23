// File-path: src/components/admin/admin-masters/trade/TradeList.jsx
import React, { useState } from 'react';
import CandidateFooterPagination from '../../admin-audit-trail/candidate-list/CandidateFooterPagination';

const TradeList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10; 

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Smoothly scroll to the specific coordinates requested
    window.scrollTo({
      top: 85,
      left: 120,
      behavior: 'smooth'
    });
  };

  const tradeData = [
    { id: 1, edu: "Center of Excellence", trade: "Excellence", duration: "1", status: "APP" },
    { id: 2, edu: "Diploma", trade: "Mechanical Engg.", duration: "1", status: "APP" },
    { id: 3, edu: "Diploma", trade: "Electrical Engg.", duration: "2", status: "APP" },
    { id: 4, edu: "Diploma", trade: "Computer Engineering", duration: "1", status: "APP" },
    { id: 5, edu: "Diploma", trade: "Civil Engineering", duration: "1", status: "APP" },
    { id: 6, edu: "Graduate", trade: "Bachelor of Commerce", duration: "1", status: "APP" },
  ];

  return (
    <div className="gov-table-container animate-fadeIn">
      <div className="bg-mdl-navy text-white px-4 py-2 text-xs font-black uppercase tracking-widest border-b border-white/20">
        Trade List
      </div>

      <div className="p-3 bg-gray-50 flex gap-2 border-b border-gray-200">
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy">Approve</button>
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy">Block</button>
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy">Delete</button>
      </div>

      <div className="overflow-x-auto bg-white p-px">
        <table className="gov-table">
          <thead className="gov-table-thead">
            <tr className="border-t border-white/10">
              <th className="gov-table-th w-10"><input type="checkbox" className="cursor-pointer" /></th>
              <th className="gov-table-th w-16">Sr.No</th>
              <th className="gov-table-th">Education Name</th>
              <th className="gov-table-th">Trade Name</th>
              <th className="gov-table-th w-32">Trade Duration</th>
              <th className="gov-table-th w-24">Status</th>
              <th className="gov-table-th w-24">Edit</th>
            </tr>
          </thead>
          <tbody>
            {tradeData.map((item) => (
              <tr key={item.id} className="gov-table-tr text-center">
                <td className="gov-table-td"><input type="checkbox" className="cursor-pointer" /></td>
                <td className="gov-table-td font-bold text-slate-600">{item.id}</td>
                <td className="gov-table-td text-left font-medium">{item.edu}</td>
                <td className="gov-table-td text-left font-medium">{item.trade}</td>
                <td className="gov-table-td">{item.duration}</td>
                <td className="gov-table-td"><span className="badge-app">{item.status}</span></td>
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

export default TradeList;