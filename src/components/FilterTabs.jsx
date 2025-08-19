import React from 'react';

const FilterTabs = ({ activeFilter, onFilterChange }) => {
  const filters = ['All', 'Individual', 'Company'];
  
  return (
    <div className="flex bg-white rounded-lg border">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeFilter === filter
              ? 'bg-gray-100 text-gray-900 border-b-2 border-black'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;