import React from 'react';
import { sortableFields } from '../constants/mockData';

const SortIndicators = ({ sortCriteria }) => {
  if (sortCriteria.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-start gap-2 text-sm text-gray-600">
      <span className="font-medium">Sorted by:</span>
      <div className="flex flex-wrap gap-2">
        {sortCriteria.map((criterion, index) => {
          const field = sortableFields.find(f => f.key === criterion.field);
          const directionText = field?.type === 'date' 
            ? (criterion.direction === 'asc' ? 'Oldest to Newest' : 'Newest to Oldest')
            : (criterion.direction === 'asc' ? 'A-Z' : 'Z-A');
          
          return (
            <span 
              key={criterion.id} 
              className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs whitespace-nowrap"
            >
              {index + 1}. {field?.label} ({directionText})
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default SortIndicators;