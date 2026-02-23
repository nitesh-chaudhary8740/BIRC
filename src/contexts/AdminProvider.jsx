// File-path: src/contexts/AdminProvider.jsx
import React from 'react';
import { AdminContext } from './AdminContext.js';
import { AddApprenticeJobsProvider } from './admin/admin-home/AddApprenticeJobsProvider.jsx';
import { ApprenticeJobsListProvider } from './admin/admin-home/ApprenticeJobsListProvider.jsx';

/**
 * A helper to keep our code flat. 
 * It takes an array of Providers and wraps them around the children.
 */
const ComposeProviders = ({ providers, children }) => {
  return providers.reduceRight(
    // eslint-disable-next-line no-unused-vars
    (accumulator, CurrentProvider) => <CurrentProvider>{accumulator}</CurrentProvider>,
    children
  );
};

const AdminProvider = ({ children }) => {
  // 1. Just add your new feature providers to this simple list

  const featureProviders = [
    AddApprenticeJobsProvider,
    ApprenticeJobsListProvider,
    // AddCandidateAuditProvider, // You can add this next!
  ];

  // 2. This is the "Global" state for all Admin pages (e.g., is sidebar open?)
  const globalAdminValue = {
    portalName: "MDL Admin Dashboard",
    lastLogin: new Date().toLocaleDateString(),
    // You can add logic here to track which admin is logged in
  };

  return (
    <AdminContext.Provider value={globalAdminValue}>
      <ComposeProviders providers={featureProviders}>
        {children}
      </ComposeProviders>
    </AdminContext.Provider>
  );
};

export default AdminProvider;