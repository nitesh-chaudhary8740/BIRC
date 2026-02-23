// File-path: src/pages/admin/admin-masters/Trade.jsx
import React from 'react';
import PageTitleAndTimer from '../../../components/common/PageTitleAndTimer';
import TradeEntryForm from '../../../components/admin/admin-masters/trade/TradeEntryForm';
import TradeList from '../../../components/admin/admin-masters/trade/TradeList';

const Trade = () => {
  return (
    <div className="p-4 max-w-7xl mx-auto bg-mdl-bg min-h-screen animate-fadeIn">
      <PageTitleAndTimer title="Trade Master" />

      <div className="mt-8">
        {/* Entry Section */}
        <TradeEntryForm />

        {/* List Section */}
        <TradeList />
      </div>
    </div>
  );
};

export default Trade;