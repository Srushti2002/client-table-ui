import React from 'react';
import { GripVertical, X } from 'lucide-react';
import SortDirectionButton from './SortDirectionButton';
import { sortableFields } from '../constants/mockData';

const SortCriteriaItem = ({ 
  criterion, 
  index, 
  onToggleDirection, 
  onRemove, 
  onDragStart, 
  onDragOver, 
  onDrop 
}) => {
  const field = sortableFields.find(f => f.key === criterion.field);
  
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, index)}
      className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg cursor-move hover:bg-gray-100 transition-colors"
    >
      <GripVertical size={16} className="text-gray-400 flex-shrink-0" />
      <div className="flex items-center gap-1 text-sm flex-grow">
        <span className="text-gray-600">📊</span>
        <span className="font-medium">{field?.label}</span>
      </div>
      <div className="flex items-center gap-1">
        <SortDirectionButton
          field={field}
          direction={criterion.direction}
          onToggle={() => onToggleDirection(criterion.id)}
        />
        <button
          onClick={() => onRemove(criterion.id)}
          className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};

export default SortCriteriaItem;