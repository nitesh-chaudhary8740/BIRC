// File-path: src/pages/common/NotFound.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-9xl font-black text-slate-200">404</h1>
      <div className="absolute">
        <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-widest">Page Not Found</h2>
        <p className="text-slate-500 mt-2">The requested URL was not found on this server.</p>
        <button 
          onClick={() => navigate('/')}
          className="mt-6 bg-mdl-navy text-white px-8 py-2 font-bold uppercase text-sm hover:bg-slate-800 transition-colors"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default NotFound;