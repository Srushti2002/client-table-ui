import React from 'react';
import { X } from 'lucide-react';
import SortCriteriaItem from './SortCriteriaItem';
import AddSortOptions from './AddSortOptions';

const SortPanel = ({ 
  showSortPanel, 
  onClose, 
  sortCriteria, 
  onAddSort, 
  onRemoveSort, 
  onToggleDirection, 
  onClearAll,
  onDragStart,
  onDragOver,
  onDrop
}) => {
  if (!showSortPanel) return null;

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-gray-900">Sort By</h3>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Sort Criteria List */}
        {sortCriteria.length > 0 && (
          <div className="space-y-2 mb-4">
            {sortCriteria.map((criterion, index) => (
              <SortCriteriaItem
                key={criterion.id}
                criterion={criterion}
                index={index}
                onToggleDirection={onToggleDirection}
                onRemove={onRemoveSort}
                onDragStart={onDragStart}
                onDragOver={onDragOver}
                onDrop={onDrop}
              />
            ))}
          </div>
        )}

        {/* Add Sort Options */}
        <AddSortOptions sortCriteria={sortCriteria} onAddSort={onAddSort} />

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 mt-4">
          <button
            onClick={onClearAll}
            disabled={sortCriteria.length === 0}
            className={`text-sm transition-colors ${
              sortCriteria.length === 0 
                ? 'text-gray-300 cursor-not-allowed' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Clear all
          </button>
          <button
            onClick={onClose}
            className="bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition-colors"
          >
            Apply Sort
          </button>
        </div>
      </div>
    </div>
  );
};

export default SortPanel;