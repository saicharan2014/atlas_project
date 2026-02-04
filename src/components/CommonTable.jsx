// import { useLocation } from "react-router-dom";
// export default function CommonTable({
//   title,
//   columns,
//   data,
//   canAdd,
//   canEdit,
//   canDelete,
//   onAdd,
//   onEdit,
//   onDelete,
//   renderCell,
// }) {
//   const location = useLocation();

//   // Get last part of URL (users / roles / company)
//   const pathSegment = location.pathname.split("/").pop();

//   // Convert to readable label
//   const addLabel = pathSegment
//     ? pathSegment.charAt(0).toUpperCase() +
//       pathSegment.slice(1).replace(/s$/, "")
//     : "";

//   return (
//     <div>
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold text-gray-800">{title}</h1>

//         {canAdd && (
//           <button
//             onClick={onAdd}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Add {addLabel}
//           </button>
//         )}
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-xl shadow overflow-x-auto">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
//             <tr>
//               {columns.map((col) => (
//                 <th key={col.key} className="px-6 py-3 text-left">
//                   {col.label}
//                 </th>
//               ))}

//               {(canEdit || canDelete) && (
//                 <th className="px-6 py-3 text-left">Actions</th>
//               )}
//             </tr>
//           </thead>

//           <tbody>
//             {data.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={columns.length + 1}
//                   className="text-center py-6 text-gray-500"
//                 >
//                   No records found
//                 </td>
//               </tr>
//             ) : (
//               data.map((row) => (
//                 <tr key={row.id} className="border-b hover:bg-gray-50">
//                   {columns.map((col) => (
//                     <td key={col.key} className="px-6 py-4">
//                       {renderCell ? renderCell(col.key, row) : row[col.key]}
//                     </td>
//                   ))}

//                   {(canEdit || canDelete) && (
//                     <td className="px-6 py-4 space-x-3">
//                       {canEdit && (
//                         <button
//                           onClick={() => onEdit(row)}
//                           className="text-blue-600 hover:underline"
//                         >
//                           Edit
//                         </button>
//                       )}

//                       {canDelete && (
//                         <button
//                           onClick={() => onDelete(row.id)}
//                           className="text-red-600 hover:underline"
//                         >
//                           Delete
//                         </button>
//                       )}
//                     </td>
//                   )}
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
import { useLocation } from "react-router-dom";
import { confirmDelete } from "./ConfirmDeleteToast";
import StatusBadge from "./StatusBadge";

export default function CommonTable({
  title,
  columns,
  data,
  canAdd,
  canEdit,
  canDelete,
  onAdd,
  onEdit,
  onDelete,
  enableStatus = true, // 🔑 optional
}) {
  const location = useLocation();
  console.log("🔁 CommonTable component rendered");

  // users / roles / companies → user / role / company
  const pathSegment = location.pathname.split("/").pop();
  const entityName = pathSegment ? pathSegment.replace(/s$/, "") : "";

  // 🔴 DELETE CONFIRM HANDLER (UI ONLY)
  const handleDelete = (id) => {
    confirmDelete({
      message: `Delete this ${entityName}?`,
      onConfirm: () => onDelete(id),
    });
  };
  console.log(columns, "columns_CommonTable");
  console.log(data, " data in CommonTable");
  const tableColumns = columns.filter((col) => !col.hideInTable);

  return (
    <div>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">{title}</h1>

        {canAdd && (
          <button
            onClick={onAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add {entityName.charAt(0).toUpperCase() + entityName.slice(1)}
          </button>
        )}
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              {tableColumns.map((col) => (
                <th key={col.key} className="px-6 py-3 text-left">
                  {col.label}
                </th>
              ))}

              {(canEdit || canDelete) && (
                <th className="px-6 py-3 text-left">Actions</th>
              )}
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="text-center py-6 text-gray-500"
                >
                  No records found
                </td>
              </tr>
            ) : (
              data.map(
                (row) => (
                  console.log(row, " row in CommonTable"),
                  (
                    <tr key={row.id} className="border-b hover:bg-gray-50">
                      {tableColumns.map((col) => (
                        <td key={`${row.id}-${col.key}`} className="px-6 py-4">
                          {enableStatus && col.key === "status" ? (
                            <StatusBadge status={row.status} />
                          ) : (
                            row[col.tableKey || col.key]
                          )}
                        </td>
                      ))}

                      {(canEdit || canDelete) && (
                        <td className="px-6 py-4 space-x-3">
                          {canEdit && (
                            <button
                              onClick={() => onEdit(row.id)}
                              className="text-blue-600 hover:underline"
                            >
                              Edit
                            </button>
                          )}

                          {canDelete && (
                            <button
                              onClick={() => handleDelete(row.id)}
                              className="text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  )
                ),
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
