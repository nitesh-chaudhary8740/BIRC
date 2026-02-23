// File-path: src/components/admin/admin-masters/login-category/LoginCategoryList.jsx
import React, { useState } from 'react';
import CandidateFooterPagination from '../../admin-audit-trail/candidate-list/CandidateFooterPagination';

const LoginCategoryList = () => {
  const [currentPage, setCurrentPage] = useState(1);

  // Sample data based on Screenshot (136)
  const categoryData = [
    { id: 1, name: "dashhdsfsdf", status: "APP" },
    { id: 2, name: "fsdfsdf", status: "APP" },
    { id: 3, name: "hello", status: "APP" },
    { id: 4, name: "HR (ATS)", status: "APP" },
    { id: 5, name: "TECH (ATS)", status: "APP" },
  ];

  const totalRecords = categoryData.length;
  const totalPages = Math.ceil(totalRecords / 10);

  const handlePageChange = (p) => {
    setCurrentPage(p);
    // Mandatory scroll logic for administrative masters
    window.scrollTo(120, 85);
  };

  return (
    <div className="gov-table-container animate-fadeIn">
      <div className="bg-mdl-navy text-white px-4 py-2 text-xs font-black uppercase tracking-widest border-b border-white/20">
        List
      </div>
      
      {/* Top Action Bar */}
      <div className="p-3 bg-gray-50 flex flex-wrap gap-2 border-b border-gray-200">
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy transition-all">Approve</button>
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy transition-all">Block</button>
        <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase hover:bg-mdl-navy transition-all">Delete</button>
      </div>

      <div className="overflow-x-auto bg-white p-px">
        <table className="gov-table">
          <thead className="gov-table-thead">
            <tr>
              <th className="gov-table-th w-10"><input type="checkbox" className="cursor-pointer" /></th>
              <th className="gov-table-th w-16">Sr.No</th>
              <th className="gov-table-th text-left">Login Category Name</th>
              <th className="gov-table-th w-24">Status</th>
              <th className="gov-table-th w-24">Edit</th>
            </tr>
          </thead>
          <tbody>
            {categoryData.map((item) => (
              <tr key={item.id} className="gov-table-tr text-center">
                <td className="gov-table-td"><input type="checkbox" className="cursor-pointer" /></td>
                <td className="gov-table-td font-bold text-slate-600">{item.id}</td>
                <td className="gov-table-td text-left font-medium">{item.name}</td>
                <td className="gov-table-td">
                  <span className="badge-app">{item.status}</span>
                </td>
                <td className="gov-table-td">
                  <button className="btn-table-action">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer with conditional Pagination */}
      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase">Approve</button>
            <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase">Block</button>
            <button className="px-3 py-1 bg-mdl-blue text-white text-[10px] font-bold rounded-sm uppercase">Delete</button>
          </div>

          {/* Logic: Only show pagination if records are 10 or more */}
          {totalRecords >= 10 && (
            <CandidateFooterPagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginCategoryList;