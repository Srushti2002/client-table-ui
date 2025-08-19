import React, { useState } from 'react';
import { Plus, Filter } from 'lucide-react';

// Components
import FilterTabs from '../components/FilterTabs';
import SearchBar from '../components/SearchBar';
import SortPanel from '../components/SortPanel';
import ClientTable from '../components/ClientTable';
import SortIndicators from '../components/SortIndicators';

// Hooks
import { useSortLogic } from '../hooks/UseSortLogic';
import { useClientFilters } from '../hooks/UseClientFilters';

import { mockClients } from '../constants/mockData';

const ClientListTable = () => {
  const [showSortPanel, setShowSortPanel] = useState(false);

  // Custom hooks
  const {
    activeFilter,
    setActiveFilter,
    searchTerm,
    setSearchTerm,
    filteredClients
  } = useClientFilters(mockClients);

  const {
    sortedData,
    sortCriteria,
    addSortCriterion,
    removeSortCriterion,
    toggleSortDirection,
    clearAllSorts,
    handleDragStart,
    handleDragOver,
    handleDrop
  } = useSortLogic(filteredClients);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Clients</h1>
          <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
            <Plus size={16} />
            Add Client
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
          <FilterTabs 
            activeFilter={activeFilter} 
            onFilterChange={setActiveFilter} 
          />
          
          <div className="flex items-center gap-2 sm:ml-auto">
            <SearchBar 
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
            <div className="relative">
              <button
                onClick={() => setShowSortPanel(!showSortPanel)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter size={16} />
                <span className="hidden sm:inline">Sort By</span>
                {sortCriteria.length > 0 && (
                  <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {sortCriteria.length}
                  </span>
                )}
              </button>

              <SortPanel
                showSortPanel={showSortPanel}
                onClose={() => setShowSortPanel(false)}
                sortCriteria={sortCriteria}
                onAddSort={addSortCriterion}
                onRemoveSort={removeSortCriterion}
                onToggleDirection={toggleSortDirection}
                onClearAll={clearAllSorts}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              />
            </div>
          </div>
        </div>

        <ClientTable 
          clients={sortedData}
        />
        
        <SortIndicators sortCriteria={sortCriteria} />
      </div>
    </div>
  );
};

export default ClientListTable;