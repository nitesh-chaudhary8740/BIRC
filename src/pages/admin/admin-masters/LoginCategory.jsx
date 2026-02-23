// File-path: src/pages/admin/admin-masters/LoginCategory.jsx
import React from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';
import LoginCategoryForm from '../../../components/admin/admin-masters/login-category/LoginCategoryForm';
import LoginCategoryList from '../../../components/admin/admin-masters/login-category/LoginCategoryList';

const LoginCategory = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen">
      <PageTitleAndTimer title="Login Category Master" />

      <div className="mt-8 space-y-8">
        <LoginCategoryForm />
        <LoginCategoryList />
      </div>
    </div>
  );
};

export default LoginCategory;