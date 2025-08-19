import { useState, useMemo } from 'react';

export const useClientFilters = (clients) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = useMemo(() => {
    let filtered = clients;

    // Apply type filter
    if (activeFilter !== 'All') {
      filtered = filtered.filter(client => client.type === activeFilter);
    }

    // Apply search filter
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(client => 
        client.name.toLowerCase().includes(searchLower) ||
        client.email.toLowerCase().includes(searchLower) ||
        client.type.toLowerCase().includes(searchLower) ||
        client.status.toLowerCase().includes(searchLower) ||
        client.updatedBy.toLowerCase().includes(searchLower) ||
        client.id.toString().includes(searchLower)
      );
    }

    return filtered;
  }, [clients, activeFilter, searchTerm]);

  return {
    activeFilter,
    setActiveFilter,
    searchTerm,
    setSearchTerm,
    filteredClients
  };
};
