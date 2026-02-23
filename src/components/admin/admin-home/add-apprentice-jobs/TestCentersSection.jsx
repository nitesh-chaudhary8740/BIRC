// File-path:src\components\admin\admin-home\add-apprentice-jobs\TestCentersSection.jsx
import React from 'react';
import { useAddApprenticeJobs } from '../../../../hooks/admin/admin-home/useAddApprenticeJobs';

const TestCentersSection = ({ isOpen, toggle }) => {
  const { formData, updateField } = useAddApprenticeJobs();
  const selectedCities = formData.testCenters.selectedCities;

  const cities = [
    "Aurangabad", "East Mumbai", "Harbour Suburbs", "Kolhpur", 
    "Latur", "Mumbai", "Nagpur", "Nashik", "North Central Mumbai", 
    "North Mumbai", "Pune", "South Central Mumbai", "South Mumbai", 
    "Thane", "West Mumbai"
  ];

  const handleToggleCity = (city) => {
    let updatedSelection;
    if (selectedCities.includes(city)) {
      updatedSelection = selectedCities.filter(c => c !== city);
    } else {
      updatedSelection = [...selectedCities, city];
    }
    updateField('testCenters', 'selectedCities', updatedSelection);
  };

  return (
    <div className="mb-2 shadow-sm border border-slate-300">
      {/* Global Class: section-header-bar */}
      <button 
        type="button" 
        onClick={toggle} 
        className="section-header-bar"
      >
        <span>Test Centers</span>
        <span className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="p-6 bg-white animate-fadeIn">
          <div className="border border-gray-300 rounded-sm overflow-hidden">
            {/* Header row - Styled to match your MDL palette */}
            <div className="bg-slate-500 text-white px-4 py-2 text-xs font-bold uppercase tracking-wider border-b border-gray-300">
              Test Center City
            </div>
            
            {/* Scrollable list of cities using zebra-row utility */}
            <div className="max-h-100 overflow-y-auto">
              {cities.map((city) => (
                <div 
                  key={city} 
                  className="zebra-row cursor-pointer group"
                  onClick={() => handleToggleCity(city)}
                >
                  <input 
                    type="checkbox" 
                    checked={selectedCities.includes(city)}
                    onChange={() => {}} // Div handles the click
                    className="w-4 h-4 accent-mdl-blue cursor-pointer"
                  />
                  <span className="text-sm font-bold text-slate-700 select-none group-hover:text-mdl-blue transition-colors">
                    {city}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-4 text-[10px] text-gray-500 italic">
            * Multiple test centers can be selected for this job post.
          </div>
        </div>
      )}
    </div>
  );
};

export default TestCentersSection;