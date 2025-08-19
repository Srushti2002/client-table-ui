import React from 'react';

const TableRow = ({ client, index }) => {
  return (
    <tr className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
      index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
    }`}>
      <td className="p-4"></td>
      <td className="p-4 text-sm text-blue-600 font-medium">{client.id}</td>
      <td className="p-4 text-sm text-gray-900 font-medium">{client.name}</td>
      <td className="p-4 text-sm text-gray-700">{client.type}</td>
      <td className="p-4 text-sm text-gray-700">{client.email}</td>
      <td className="p-4">
        <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
          client.status === 'Active' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            client.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'
          }`} />
          {client.status}
        </span>
      </td>
      <td className="p-4 text-sm text-gray-700">{client.updatedBy}</td>
    </tr>
  );
};

export default TableRow;

// import React from 'react';

// const TableRow = ({ client, index, isSelected, onSelect }) => {
//   return (
//     <tr className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
//       index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
//     } ${isSelected ? 'bg-blue-50' : ''}`}>
//       <td className="p-4">
//         <input 
//           type="checkbox" 
//           className="rounded" 
//           checked={isSelected}
//           onChange={() => onSelect(client.id)}
//         />
//       </td>
//       <td className="p-4 text-sm text-blue-600 font-medium">{client.id}</td>
//       <td className="p-4 text-sm text-gray-900 font-medium">{client.name}</td>
//       <td className="p-4 text-sm text-gray-700">{client.type}</td>
//       <td className="p-4 text-sm text-gray-700">{client.email}</td>
//       <td className="p-4">
//         <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
//           client.status === 'Active' 
//             ? 'bg-green-100 text-green-800' 
//             : 'bg-gray-100 text-gray-800'
//         }`}>
//           <div className={`w-2 h-2 rounded-full ${
//             client.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'
//           }`} />
//           {client.status}
//         </span>
//       </td>
//       <td className="p-4 text-sm text-gray-700">{client.updatedBy}</td>
//     </tr>
//   );
// };

// export default TableRow;