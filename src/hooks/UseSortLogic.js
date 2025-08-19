import { useState, useEffect, useMemo } from 'react';

export const useSortLogic = (initialData) => {
  const [sortCriteria, setSortCriteria] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);

  const sortedData = useMemo(() => {
    if (sortCriteria.length === 0) {
      return initialData;
    }

    return [...initialData].sort((a, b) => {
      for (const criterion of sortCriteria) {
        const { field, direction } = criterion;
        let aVal = a[field];
        let bVal = b[field];

        // Handle dates
        if (aVal instanceof Date && bVal instanceof Date) {
          aVal = aVal.getTime();
          bVal = bVal.getTime();
        }

        // Handle strings (case insensitive)
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          aVal = aVal.toLowerCase();
          bVal = bVal.toLowerCase();
        }

        if (aVal < bVal) return direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [initialData, sortCriteria]);

  const addSortCriterion = (field) => {
    if (sortCriteria.find(c => c.field === field)) return;
    setSortCriteria(prev => [...prev, { field, direction: 'asc', id: Date.now() }]);
  };

  const removeSortCriterion = (id) => {
    setSortCriteria(prev => prev.filter(c => c.id !== id));
  };

  const toggleSortDirection = (id) => {
    setSortCriteria(prev => prev.map(c => 
      c.id === id ? { ...c, direction: c.direction === 'asc' ? 'desc' : 'asc' } : c
    ));
  };

  const clearAllSorts = () => {
    setSortCriteria([]);
  };

  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    if (draggedItem === null) return;

    const newCriteria = [...sortCriteria];
    const draggedCriterion = newCriteria[draggedItem];
    
    newCriteria.splice(draggedItem, 1);
    newCriteria.splice(dropIndex, 0, draggedCriterion);
    
    setSortCriteria(newCriteria);
    setDraggedItem(null);
  };

  return {
    sortedData,
    sortCriteria,
    addSortCriterion,
    removeSortCriterion,
    toggleSortDirection,
    clearAllSorts,
    handleDragStart,
    handleDragOver,
    handleDrop
  };
};
