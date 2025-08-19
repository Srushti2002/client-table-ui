import React from 'react';
import TableRow from './TableRow';

const ClientTable = ({ clients }) => {
  return (
    <table className="w-full">
      <thead className="bg-gray-50 border-b border-gray-200">
        <tr>
          <th className="text-left p-4 text-sm font-medium text-gray-700"></th>
          <th className="text-left p-4 text-sm font-medium text-gray-700">Client ID</th>
          <th className="text-left p-4 text-sm font-medium text-gray-700">Client Name</th>
          <th className="text-left p-4 text-sm font-medium text-gray-700">Client Type</th>
          <th className="text-left p-4 text-sm font-medium text-gray-700">Email</th>
          <th className="text-left p-4 text-sm font-medium text-gray-700">Status</th>
          <th className="text-left p-4 text-sm font-medium text-gray-700">Updated By</th>
        </tr>
      </thead>
      <tbody>
        {clients.length === 0 ? (
          <tr>
            <td colSpan="7" className="p-8 text-center text-gray-500">
              No clients found matching your criteria
            </td>
          </tr>
        ) : (
          clients.map((client, index) => (
            <TableRow
              key={client.id}
              client={client}
              index={index}
            />
          ))
        )}
      </tbody>
    </table>
  );
};

export default ClientTable;






// import React from 'react';
// import TableRow from './TableRow';

// const ClientTable = ({ clients, selectedClients, onSelectClient, onSelectAll }) => {
//   const allSelected = clients.length > 0 && clients.every(client => 
//     selectedClients.includes(client.id)
//   );
  
//   const someSelected = selectedClients.length > 0 && !allSelected;

//   return (
//     <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
//       <table className="w-full">
//         <thead className="bg-gray-50 border-b border-gray-200">
//           <tr>
//             <th className="text-left p-4 text-sm font-medium text-gray-700">
//               <input 
//                 type="checkbox" 
//                 className="rounded" 
//                 checked={allSelected}
//                 ref={input => {
//                   if (input) input.indeterminate = someSelected;
//                 }}
//                 onChange={() => onSelectAll(!allSelected)}
//               />
//             </th>
//             <th className="text-left p-4 text-sm font-medium text-gray-700">Client ID</th>
//             <th className="text-left p-4 text-sm font-medium text-gray-700">Client Name</th>
//             <th className="text-left p-4 text-sm font-medium text-gray-700">Client Type</th>
//             <th className="text-left p-4 text-sm font-medium text-gray-700">Email</th>
//             <th className="text-left p-4 text-sm font-medium text-gray-700">Status</th>
//             <th className="text-left p-4 text-sm font-medium text-gray-700">Updated By</th>
//           </tr>
//         </thead>
//         <tbody>
//           {clients.length === 0 ? (
//             <tr>
//               <td colSpan="7" className="p-8 text-center text-gray-500">
//                 No clients found matching your criteria
//               </td>
//             </tr>
//           ) : (
//             clients.map((client, index) => (
//               <TableRow 
//                 key={client.id} 
//                 client={client} 
//                 index={index}
//                 isSelected={selectedClients.includes(client.id)}
//                 onSelect={onSelectClient}
//               />
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ClientTable;