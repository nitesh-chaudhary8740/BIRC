// File-path: src/components/admin/admin-masters/education/EducationList.jsx
import React from 'react';

const EducationList = () => {
  const educationData = [
    { id: 1, groupName: "Group A", educationName: "SSC", status: "APP" },
    { id: 2, groupName: "Group B", educationName: "I.T.I", status: "APP" },
    { id: 3, groupName: "Group C", educationName: "VIII", status: "APP" },
    { id: 4, groupName: "Group D", educationName: "Graduate", status: "APP" },
    { id: 5, groupName: "Group D", educationName: "Diploma", status: "APP" },
    { id: 6, groupName: "Group E", educationName: "Instructor On-contract", status: "APP" },
    { id: 7, groupName: "Group F", educationName: "Center of Excellence", status: "APP" },
  ];

  return (
    <div className="gov-table-container animate-fadeIn">
      {/* 1. Section Header Bar (The 'List' strip) */}
      <div className="bg-mdl-navy text-white px-4 py-2 text-xs font-black uppercase tracking-widest border-b border-white/20">
        Education List
      </div>

      {/* 2. Table Area with a slight top margin/padding to separate from the blue bar */}
      <div className="overflow-x-auto bg-white p-px"> 
        <table className="gov-table">
          <thead className="gov-table-thead">
            <tr className="border-t border-white/10"> {/* Subtle separator */}
              <th className="gov-table-th w-24">Sr. No.</th>
              <th className="gov-table-th">Group Name</th>
              <th className="gov-table-th">Education Name</th>
              <th className="gov-table-th w-32">Status</th>
            </tr>
          </thead>
          <tbody>
            {educationData.map((item, index) => (
              <tr key={item.id} className="gov-table-tr text-center">
                <td className="gov-table-td font-bold text-slate-600">{index + 1}</td>
                <td className="gov-table-td text-left font-medium">{item.groupName}</td>
                <td className="gov-table-td text-left font-medium">{item.educationName}</td>
                <td className="gov-table-td">
                  <span className="badge-app">{item.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EducationList;