import React from 'react';
import { ChevronUp } from 'lucide-react';
import { sortableFields } from '../constants/mockData';

const AddSortOptions = ({ sortCriteria, onAddSort }) => {
  const availableFields = sortableFields.filter(
    field => !sortCriteria.find(c => c.field === field.key)
  );

  if (availableFields.length === 0) {
    return (
      <div className="text-sm text-gray-500 text-center py-4">
        All available fields are already being used for sorting
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {availableFields.map((field) => (
        <button
          key={field.key}
          onClick={() => onAddSort(field.key)}
          className="flex items-center gap-2 w-full p-2 text-left text-sm hover:bg-gray-50 rounded-lg transition-colors"
        >
          <span className="text-gray-600">📊</span>
          <span className="flex-grow">{field.label}</span>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <ChevronUp size={12} />
            <span className="hidden sm:inline">
              {field.type === 'date' ? 'Oldest to Newest' : 'A-Z'}
            </span>
            <span className="sm:hidden">↑</span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default AddSortOptions;