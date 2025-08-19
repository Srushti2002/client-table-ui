import { useState } from 'react';

export const useClientSelection = () => {
  const [selectedClients, setSelectedClients] = useState([]);

  const selectClient = (clientId) => {
    setSelectedClients(prev => 
      prev.includes(clientId)
        ? prev.filter(id => id !== clientId)
        : [...prev, clientId]
    );
  };

  const selectAllClients = (clients, selectAll) => {
    if (selectAll) {
      setSelectedClients(clients.map(client => client.id));
    } else {
      setSelectedClients([]);
    }
  };

  const clearSelection = () => {
    setSelectedClients([]);
  };

  return {
    selectedClients,
    selectClient,
    selectAllClients,
    clearSelection
  };
};