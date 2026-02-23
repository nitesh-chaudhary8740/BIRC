// File-path: src/pages/admin/admin-masters/DomicileState.jsx
import React from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';
import DomicileStateEntryForm from '../../../components/admin/admin-masters/domicile-state/DomicileStateEntryForm';
import DomicileStateList from '../../../components/admin/admin-masters/domicile-state/DomicileStateList';

const DomicileState = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      <PageTitleAndTimer title="Domicile State Master" />

      <div className="mt-8">
        <DomicileStateEntryForm />
        <DomicileStateList />
      </div>
    </div>
  );
};

export default DomicileState;