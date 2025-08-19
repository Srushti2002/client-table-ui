import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const SortDirectionButton = ({ field, direction, onToggle }) => {
  const getDirectionText = () => {
    if (field.type === 'date') {
      return direction === 'asc' ? 'Oldest to Newest' : 'Newest to Oldest';
    }
    return direction === 'asc' ? 'A-Z' : 'Z-A';
  };

  const getDirectionIcon = () => {
    return direction === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
  };

  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-1 px-2 py-1 text-xs bg-white border rounded hover:bg-gray-50 transition-colors whitespace-nowrap"
    >
      {getDirectionIcon()}
      <span className="hidden sm:inline">{getDirectionText()}</span>
      <span className="sm:hidden">{direction === 'asc' ? '↑' : '↓'}</span>
    </button>
  );
};

export default SortDirectionButton;