// File-path: src/pages/admin/admin-masters/City.jsx
import React from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';
import CityForm from '../../../components/admin/admin-masters/city/CityForm';
import CityList from '../../../components/admin/admin-masters/city/CityList';

const City = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      <PageTitleAndTimer title="City Master" />

      <div className="mt-8 space-y-8">
        <CityForm />
        <CityList />
      </div>
    </div>
  );
};

export default City;