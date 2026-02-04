// import { useState } from "react";
// import { toast } from "react-toastify";

// const ROLE_PERMISSIONS = {
//   Admin: ["view", "add", "edit", "delete"],
//   User: ["view"],
// };

// const can = (role, permission) => ROLE_PERMISSIONS[role]?.includes(permission);

// const initialRoles = [
//   { id: 1, role: "Admin", status: "Active" },
//   { id: 2, role: "Manager", status: "Active" },
//   { id: 3, role: "User", status: "Active" },
// ];

// export default function Roles() {
//   const [roles, setRoles] = useState(initialRoles);
//   const [editingRole, setEditingRole] = useState(null);
//   const [isAdding, setIsAdding] = useState(false);

//   const currentUser = {
//     role: localStorage.getItem("role") || "User",
//   };

//   const [newRole, setNewRole] = useState({
//     role: "",
//     status: "Active",
//   });

//   // DELETE ROLE
//   const handleDelete = (id) => {
//     toast(
//       ({ closeToast }) => (
//         <div>
//           <p className="mb-2">Delete this role?</p>
//           <div className="flex gap-2">
//             <button
//               className="bg-red-500 px-3 py-1 text-white rounded"
//               onClick={() => {
//                 setRoles((prev) => prev.filter((r) => r.id !== id));
//                 closeToast();
//               }}
//             >
//               Yes
//             </button>
//             <button
//               className="bg-gray-300 px-3 py-1 rounded"
//               onClick={closeToast}
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       ),
//       { autoClose: false }
//     );
//   };

//   // SAVE EDIT
//   const handleSaveEdit = () => {
//     setRoles(roles.map((r) => (r.id === editingRole.id ? editingRole : r)));
//     setEditingRole(null);
//     toast.success("Role updated ✅");
//   };

//   // ADD ROLE
//   const handleAddRole = () => {
//     if (!newRole.role) {
//       toast.error("Role name is required ❌");
//       return;
//     }

//     setRoles([
//       ...roles,
//       {
//         id: Date.now(),
//         ...newRole,
//       },
//     ]);

//     toast.success("Role added successfully ✅");
//     setNewRole({ role: "", status: "Active" });
//     setIsAdding(false);
//   };

//   return (
//     <div>
//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold text-gray-800">Roles</h1>

//         {can(currentUser.role, "add") && (
//           <button
//             onClick={() => setIsAdding(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//           >
//             + Add Role
//           </button>
//         )}
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-xl shadow overflow-x-auto">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
//             <tr>
//               <th className="px-6 py-3 text-left">Role</th>
//               <th className="px-6 py-3 text-left">Status</th>
//               {can(currentUser.role, "edit") && (
//                 <th className="px-6 py-3 text-left">Actions</th>
//               )}
//             </tr>
//           </thead>

//           <tbody>
//             {roles.map((roleItem) => (
//               <tr key={roleItem.id} className="border-b hover:bg-gray-50">
//                 <td className="px-6 py-4 font-medium">{roleItem.role}</td>

//                 <td className="px-6 py-4">
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                       roleItem.status === "Active"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-red-100 text-red-700"
//                     }`}
//                   >
//                     {roleItem.status}
//                   </span>
//                 </td>

//                 {can(currentUser.role, "edit") && (
//                   <td className="px-6 py-4 space-x-3">
//                     <button
//                       onClick={() => setEditingRole(roleItem)}
//                       className="text-blue-600 hover:underline"
//                     >
//                       Edit
//                     </button>

//                     {can(currentUser.role, "delete") && (
//                       <button
//                         onClick={() => handleDelete(roleItem.id)}
//                         className="text-red-600 hover:underline"
//                       >
//                         Delete
//                       </button>
//                     )}
//                   </td>
//                 )}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* ADD ROLE MODAL */}
//       {isAdding && can(currentUser.role, "add") && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-xl w-full max-w-md">
//             <h2 className="text-xl font-bold mb-4">Add Role</h2>

//             <input
//               className="w-full border p-2 rounded mb-3"
//               placeholder="Role Name"
//               value={newRole.role}
//               onChange={(e) => setNewRole({ ...newRole, role: e.target.value })}
//             />

//             <select
//               className="w-full border p-2 rounded mb-4"
//               value={newRole.status}
//               onChange={(e) =>
//                 setNewRole({ ...newRole, status: e.target.value })
//               }
//             >
//               <option>Active</option>
//               <option>Inactive</option>
//             </select>

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setIsAdding(false)}
//                 className="px-4 py-2 border rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddRole}
//                 className="px-4 py-2 bg-blue-600 text-white rounded"
//               >
//                 Add
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT ROLE MODAL */}
//       {editingRole && can(currentUser.role, "edit") && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-xl w-full max-w-md">
//             <h2 className="text-xl font-bold mb-4">Edit Role</h2>

//             <input
//               className="w-full border p-2 rounded mb-3"
//               value={editingRole.role}
//               disabled
//             />

//             <select
//               className="w-full border p-2 rounded mb-4"
//               value={editingRole.status}
//               onChange={(e) =>
//                 setEditingRole({
//                   ...editingRole,
//                   status: e.target.value,
//                 })
//               }
//             >
//               <option>Active</option>
//               <option>Inactive</option>
//             </select>

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setEditingRole(null)}
//                 className="px-4 py-2 border rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSaveEdit}
//                 className="px-4 py-2 bg-blue-600 text-white rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// import { useState } from "react";
// import { toast } from "react-toastify";
// import CommonTable from "../components/CommonTable";

// const ROLE_PERMISSIONS = {
//   Admin: ["view", "add", "edit", "delete"],
//   User: ["view"],
// };

// const can = (role, permission) => ROLE_PERMISSIONS[role]?.includes(permission);

// const initialRoles = [
//   { id: 1, role: "Admin", status: "Active" },
//   { id: 2, role: "Manager", status: "Active" },
//   { id: 3, role: "User", status: "Active" },
// ];

// export default function Roles() {
//   const role = localStorage.getItem("role") || "Admin";

//   const [roles, setRoles] = useState(initialRoles);
//   const [editingRole, setEditingRole] = useState(null);
//   const [showAddModal, setShowAddModal] = useState(false);

//   const [form, setForm] = useState({
//     role: "",
//     status: "Active",
//   });

//   const columns = [
//     { key: "role", label: "Role" },
//     { key: "status", label: "Status" },
//   ];

//   // DELETE
//   const handleDelete = (id) => {
//     toast(
//       ({ closeToast }) => (
//         <div>
//           <p className="mb-2">Delete this role?</p>
//           <div className="flex gap-2">
//             <button
//               className="bg-red-500 px-3 py-1 text-white rounded"
//               onClick={() => {
//                 setRoles((prev) => prev.filter((r) => r.id !== id));
//                 closeToast();
//               }}
//             >
//               Yes
//             </button>
//             <button
//               className="bg-gray-300 px-3 py-1 rounded"
//               onClick={closeToast}
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       ),
//       { autoClose: false }
//     );
//   };

//   // ADD / UPDATE
//   const handleSave = () => {
//     if (!form.role) {
//       toast.error("Role name is required ❌");
//       return;
//     }

//     if (editingRole) {
//       setRoles((prev) =>
//         prev.map((r) =>
//           r.id === editingRole.id ? { ...r, status: form.status } : r
//         )
//       );
//       toast.success("Role updated ✅");
//     } else {
//       setRoles((prev) => [...prev, { id: Date.now(), ...form }]);
//       toast.success("Role added ✅");
//     }

//     setForm({ role: "", status: "Active" });
//     setEditingRole(null);
//     setShowAddModal(false);
//   };

//   const renderCell = (key, row) => {
//     if (key === "status") {
//       return (
//         <span
//           className={`px-3 py-1 rounded-full text-xs font-semibold ${
//             row.status === "Active"
//               ? "bg-green-100 text-green-700"
//               : "bg-red-100 text-red-700"
//           }`}
//         >
//           {row.status}
//         </span>
//       );
//     }
//     return row[key];
//   };

//   return (
//     <>
//       <CommonTable
//         title="Roles"
//         columns={columns}
//         data={roles}
//         canAdd={can(role, "add")}
//         canEdit={can(role, "edit")}
//         canDelete={can(role, "delete")}
//         onAdd={() => {
//           setForm({ role: "", status: "Active" });
//           setShowAddModal(true);
//         }}
//         onEdit={(row) => {
//           setEditingRole(row);
//           setForm(row);
//         }}
//         onDelete={handleDelete}
//         renderCell={renderCell}
//       />

//       {/* ADD / EDIT MODAL */}
//       {(showAddModal || editingRole) && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-xl w-full max-w-md">
//             <h2 className="text-xl font-bold mb-4">
//               {editingRole ? "Edit Role" : "Add Role"}
//             </h2>

//             <input
//               className="w-full border p-2 rounded mb-3"
//               placeholder="Role Name"
//               value={form.role}
//               disabled={!!editingRole}
//               onChange={(e) => setForm({ ...form, role: e.target.value })}
//             />

//             <select
//               className="w-full border p-2 rounded mb-4"
//               value={form.status}
//               onChange={(e) => setForm({ ...form, status: e.target.value })}
//             >
//               <option>Active</option>
//               <option>Inactive</option>
//             </select>

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => {
//                   setEditingRole(null);
//                   setShowAddModal(false);
//                 }}
//                 className="px-4 py-2 border rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 className="px-4 py-2 bg-blue-600 text-white rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }
import { useCallback, useEffect, useMemo, useState } from "react";
import CommonTable from "../../components/CommonTable";
import useSaveHandler from "../../components/useSaveHandler";
import {
  addRoleApi,
  deleteRoleApi,
  // getRoles,
  getRolesList,
  updateRoleApi,
} from "../../apis/rolesApis";

import CommonFormModal from "../../components/CommonFormModal";

import DynamicForm from "../../components/Form/DynamicForm";
import { buildColumnsFromData } from "../../utils/buildColumnsFromData";
import { useSelector } from "react-redux";
import { can } from "../../config/permissions";
import { toast } from "react-toastify";
// const can = (role, permission) => ROLE_PERMISSIONS[role]?.includes(permission);

// const initialRoles = [
//   { id: 1, role: "Admin", status: "Active" },
//   { id: 2, role: "Manager", status: "Active" },
//   { id: 3, role: "User", status: "Active" },
// ];
const mapUser = (u) => ({
  role_name: u.role_name,
  status: u.is_active == true ? "Active" : "Inactive",
  id: u.id,
});
export default function Roles() {
  // const role = localStorage.getItem("role") || "Admin";
  console.log("🔁 Roles component rendered");
  const role = useSelector((state) => state.auth.role);
  const [roles, setRoles] = useState([]);
  const [editingRole, setEditingRole] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  // const [roleColumns, setroleColumns] = useState([]);
  const [isAdding, setisAdding] = useState(false);
  const [form, setForm] = useState({
    role_name: "",
    status: "",
  });

  // const roleColumns = [
  //   {
  //     key: "role",
  //     label: "Role",
  //     type: "input",
  //     disabledOnEdit: true,
  //   },
  //   {
  //     key: "status",
  //     label: "Status",
  //     type: "select",
  //     options: ["Active", "Inactive"],
  //   },
  // ];

  const { handleSave } = useSaveHandler({
    dataSetter: setRoles,
    form,
    setForm,
    editingItem: editingRole,
    setEditingItem: setEditingRole,
    closeModal: () => setShowModal(false),
    entityName: "Role",
    validate: (f) => (!f.role_name ? "Role name is required ❌" : null),

    apiAdd: addRoleApi,
    apiUpdate: updateRoleApi,
    mapResponseToItem: (item) => mapUser(item),
  });

  // 🔹 FETCH ROLES
  // useEffect(() => {
  //   let mounted = true;

  //   getRolesList()
  //     .then((list) => {
  //       if (!mounted) return;
  //       setRoles(
  //         list.map((r) => ({
  //           id: r.id,
  //           role: r.roleName,
  //           status: r.status,
  //         }))
  //       );
  //     })
  //     .catch(() => {
  //       // toast.error("Failed to load roles");
  //     })
  //     .finally(() => {
  //       if (mounted) setLoading(false);
  //     });

  //   return () => {
  //     mounted = false;
  //   };
  // }, []);
  useEffect(() => {
    getRolesList()
      .then((response) => {
        // const data = response.data; // 👈 JSONBin
        console.log(response, " response from getRolesList");
        const list = Array.isArray(response?.data)
          ? response.data
          : Array.isArray(response)
            ? response
            : [];
        const mappedUsers = list.map((u) => mapUser(u));
        setRoles(mappedUsers);
        // setroleColumns(buildColumnsFromData(data, { isAddUser: isAdding }));
      })
      .catch((error) => {
        console.error("Error fetching roles:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleAdd = useCallback(() => {
    setForm({ role_name: "", status: "" });
    setShowModal(true);
    setisAdding(true);
    setEditingRole(null);
  }, [setForm, setShowModal, setisAdding]);

  const handleEdit = useCallback(
    (row) => {
      setEditingRole(row);
      setForm(row);
      setShowModal(true);
      setisAdding(false);
    },
    [setEditingRole, setForm, setShowModal],
  );

  const handleDelete = useCallback(
    async (id) => {
      const res = await deleteRoleApi(id);
      toast.success(res.message || "Role deleted successfully ✅");
      setRoles((prev) => prev.filter((r) => r.id !== id));
    },
    [setRoles],
  );
  const handleChange = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const closeModal = () => {
    setEditingRole(null);
    setShowModal(false);
  };
  const roleColumns = useMemo(() => {
    if (!roles.length) return [];

    return buildColumnsFromData(roles);
  }, [roles]);
  console.log(roles, "rolesssssssssssss");
  return (
    <>
      {loading ? (
        <div className="p-6 text-center">Loading roles...</div>
      ) : (
        <CommonTable
          title="Roles"
          columns={roleColumns}
          data={roles}
          canAdd={can(role, "add")}
          canEdit={can(role, "edit")}
          canDelete={can(role, "delete")}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
      <CommonFormModal
        open={showModal}
        title={editingRole ? "Edit Role" : "Add Role"}
        onClose={closeModal}
        onSave={handleSave}
      >
        {/* <CommonInput
          name="role"
          placeholder="Role Name"
          value={form.role}
          disabled={!!editingRole}
          onChange={handleChange}
        />

        <CommonSelect
          name="status"
          value={form.status}
          options={["Active", "Inactive"]}
          onChange={handleChange}
        /> */}
        <DynamicForm
          columns={roleColumns}
          form={form}
          onChange={handleChange}
          editingItem={editingRole}
          isAddingRole={isAdding}
        />
      </CommonFormModal>
    </>
  );
}
