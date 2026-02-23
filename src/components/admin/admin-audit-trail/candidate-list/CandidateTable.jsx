// File-path: src/components/admin/admin-audit-trail/candidate-list/CandidateTable.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const CandidateTable = ({ data }) => {
  const navigate = useNavigate()
  return (
    /* gov-table-container provides the standard border and overflow-x */
    <div className="gov-table-container">
      <table className="gov-table">
        <thead className="gov-table-thead">
          <tr>
            <th className="gov-table-th w-12">
              <input type="checkbox" className="accent-mdl-gold cursor-pointer" />
            </th>
            <th className="gov-table-th">Username</th>
            <th className="gov-table-th">Candidate Name</th>
            <th className="gov-table-th">Date of Birth</th>
            <th className="gov-table-th">Gender</th>
            <th className="gov-table-th">Primary Email</th>
            <th className="gov-table-th">Alternate Email</th>
            <th className="gov-table-th">Mobile No</th>
            <th className="gov-table-th text-center">Validate Status</th>
            <th className="gov-table-th text-center">Edit</th>
          </tr>
        </thead>
        {/* Using font-normal globally for the body rows */}
        <tbody className="text-slate-700 font-normal">
          {data.map((candidate, index) => (
            <tr key={index} className="gov-table-tr">
              <td className="gov-table-td text-center text-slate-400">
                {index + 1}
              </td>
              <td className="gov-table-td uppercase tracking-tighter">
                {candidate.username || '-'}
              </td>
              <td className="gov-table-td text-slate-900">
                {candidate.name}
              </td>
              <td className="gov-table-td whitespace-nowrap">
                {candidate.dob}
              </td>
              <td className="gov-table-td">
                {candidate.gender}
              </td>
              <td className="gov-table-td text-mdl-blue">
                {candidate.email}
              </td>
              <td className="gov-table-td italic text-slate-500">
                {candidate.altEmail || '-'}
              </td>
              <td className="gov-table-td tabular-nums">
                {candidate.mobile}
              </td>
              <td className="gov-table-td text-center">
                {/* Status Badges with normal weight */}
                <span className={`${
                  candidate.status === 'VALIDATED' ? 'badge-app' : 'badge-blk'
                } font-normal!`}>
                  {candidate.status}
                </span>
              </td>
              <td className="gov-table-td text-center">
                {/* Standard button with no red borders */}
                <button className="btn-table-action font-normal!" 
                onClick={()=>{
                  navigate("/admin/apprentice/edit-profile")
                }}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateTable;