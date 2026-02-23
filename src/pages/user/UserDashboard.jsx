import React from 'react';
import PageTitleAndTimer from '../../components/common/PageTitleAndTimer';
import { appliedJobs } from '../../data/user/userDashboardMockdata.js';

const UserDashboard = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto min-h-screen animate-fadeIn font-sans">
      <PageTitleAndTimer title="Online Portal For Apprentice Training School" />

      {/* User Greeting Section using new welcome-banner class */}
      <div className="welcome-banner">
        <h2 className="text-xl font-black text-slate-800">
          Welcome TEST <span className="text-lg font-bold ml-4">User ID: 753612</span>
        </h2>
      </div>

      <div className="mb-12">
        <h3 className="gov-heading-accent">Applied Job Post</h3>
        
        <div className="gov-table-container">
          <table className="gov-table">
            <thead className="gov-table-thead">
              <tr>
                <th className="gov-table-th">Applied Job Post</th>
                <th className="gov-table-th">Application Number</th>
                <th className="gov-table-th">Submission Status</th>
                <th className="gov-table-th">App Status</th>
                <th className="gov-table-th">Documents</th>
                <th className="gov-table-th">View</th>
                <th className="gov-table-th">Payment</th>
                <th className="gov-table-th">Deadline</th>
              </tr>
            </thead>
            <tbody className="text-[11px] font-bold text-slate-600 uppercase">
              {appliedJobs.map((job, idx) => (
                <tr key={idx} className="gov-table-tr">
                  <td className="gov-table-td">{job.title}</td>
                  <td className="gov-table-td font-mono">{job.appNo}</td>
                  <td className="gov-table-td text-center">{job.submissionStatus}</td>
                  <td className="gov-table-td text-center text-mdl-blue">{job.appStatus}</td>
                  <td className="gov-table-td text-center">
                    {job.isAction ? (
                      <button className="btn-table-action">{job.docStatus}</button>
                    ) : job.docStatus}
                  </td>
                  <td className="gov-table-td text-center text-mdl-blue hover:underline cursor-pointer">{job.viewForm}</td>
                  <td className={`gov-table-td text-center ${job.paymentStatus === 'COMPLETED' ? 'text-green-600' : 'text-mdl-blue'}`}>
                    {job.paymentStatus}
                  </td>
                  <td className="gov-table-td text-center text-slate-500">{job.lastDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Active Jobs Section */}
      <div className="mt-10">
        <h3 className="gov-heading-accent">Other Current Active Jobs</h3>
        <div className="border border-gray-200 rounded-sm overflow-hidden bg-white">
            <div className="flex bg-slate-50 border-b border-gray-200">
                <div className="gov-tab-active">Apprentice</div>
                <div className="flex-1 flex justify-end p-2 gap-2">
                    <input type="text" className="gov-input w-64! py-1!" placeholder="Search..." />
                    <button className="btn-table-action text-xs!">Search</button>
                </div>
            </div>
            <div className="p-10 flex justify-center">
                <div className="gov-alert-empty">No Current Job Available.</div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;