// File-path: src/pages/admin/admin-masters/StandardComment.jsx
import React from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';
import CommentForm from '../../../components/admin/admin-masters/comments/CommentForm';
import CommentList from '../../../components/admin/admin-masters/comments/CommentList';


const Comments = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen">
      <PageTitleAndTimer title="Standard Comment Master" />

      <div className="mt-8 space-y-8">
        <CommentForm />
        <CommentList />
      </div>
    </div>
  );
};

export default Comments;