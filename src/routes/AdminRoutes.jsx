import React from 'react'
import {  Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from '../Layouts/AdminLayout';
import AddApprenticeJobs from '../pages/admin/admin-home/AddApprenticeJobs';
import FormPreview from '../pages/admin/admin-home/add-apprentice-jobs/FormPreview';
import ApprenticeJobsList from '../pages/admin/admin-home/ApprenticeJobsList';
import UpComingApprenticeJobsList from '../pages/admin/admin-home/UpComingApprenticeJobsList';
import ShortListCandidate from '../pages/admin/admin-selection/ShortListCandidate';
import UploadData from '../pages/admin/admin-selection/UploadData';
import FinalShortlist from '../pages/admin/admin-selection/FinalShortlist';
import CandidateList from '../pages/admin/admin-audit-trail/CandidateList';
import Education from '../pages/admin/admin-masters/Education';
import Trade from '../pages/admin/admin-masters/Trade';
import EmailTemplate from '../pages/admin/admin-masters/EmailTemplate';
import DomicileState from '../pages/admin/admin-masters/DomicileState';
import City from '../pages/admin/admin-masters/City';
import Comments from '../pages/admin/admin-masters/Comments';
import LoginCategory from '../pages/admin/admin-masters/LoginCategory';
import ChangePassword from '../pages/admin/admin-action/ChangePassword';
import ProtectedRoute from '../components/common/ProtectedRoute';

import EditProfile from '../pages/admin/EditProfile';
function AdminRoutes() {
  return (
<Routes>
       {/* Admin Route Group */}
      <Route path="/admin/*" element={<ProtectedRoute/>}>
        {/* No-direct url/UI interaction */}
        <Route index element={<AddApprenticeJobs/>} />
        <Route path="apprentice/job-post/preview" element={<FormPreview/>} />
        <Route path="apprentice/edit-profile" element={<EditProfile/>} />
        {/* Home Menu */}
        <Route path="home/add-jobs" element={<AddApprenticeJobs/>} />
        <Route path="home/jobs-list" element={<ApprenticeJobsList/>} />
        <Route path="home/upcoming-jobs-list" element={<UpComingApprenticeJobsList/>} />
        {/* Selection Menu */}
        <Route path="selection/shortlist" element={<ShortListCandidate/>} />
        <Route path="selection/upload-data" element={<UploadData/>} />
        <Route path="selection/final-shortlist" element={<FinalShortlist/>} />
        {/* Audit Menu */}
        <Route path="audit/candidate-list" element={<CandidateList/>} />
        {/* Masters Menu */}
        <Route path="masters/education" element={<Education/>} />
        <Route path="masters/trades" element={<Trade/>} />
        <Route path="masters/email-template" element={<EmailTemplate/>} />
        <Route path="masters/domicile" element={<DomicileState/>} />
        <Route path="masters/city" element={<City/>} />
        <Route path="masters/comments" element={<Comments/>} />
        <Route path="masters/login-category" element={<LoginCategory/>} />
        {/* Action Menu */}
        <Route path="action/change-password" element={<ChangePassword/>} />
     <Route path="*" element={<Navigate to="/404" replace />} />
      </Route> 
      </Routes>
  )
}

export default AdminRoutes
