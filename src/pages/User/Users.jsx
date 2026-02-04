// import { useState } from "react";
// import { toast } from "react-toastify";

// const ROLE_PERMISSIONS = {
//   Admin: ["view", "add", "edit", "delete"],
//   User: ["view"],
// };

// const can = (role, permission) => ROLE_PERMISSIONS[role]?.includes(permission);

// const initialUsers = [
//   {
//     id: 1,
//     name: "John Doe",
//     email: "john@example.com",

//     status: "Active",
//   },
//   {
//     id: 2,
//     name: "Jane Smith",
//     email: "jane@example.com",

//     status: "Inactive",
//   },
//   {
//     id: 3,
//     name: "Alex Brown",
//     email: "alex@example.com",

//     status: "Active",
//   },
//   {
//     id: 4,
//     name: "Sara Wilson",
//     email: "sara@example.com",

//     status: "Active",
//   },
// ];

// export default function Users() {
//   const [users, setUsers] = useState(initialUsers);
//   const [editingUser, setEditingUser] = useState(null);
//   const [isAdding, setIsAdding] = useState(false);
//   const currentUser = {
//     role: localStorage.getItem("role") || "User",
//   };

//   const [newUser, setNewUser] = useState({
//     name: "",
//     email: "",
//     status: "Active",
//   });

//   // DELETE
//   const handleDelete = (id) => {
//     toast(
//       ({ closeToast }) => (
//         <div>
//           <p className="mb-2">Delete this user?</p>
//           <div className="flex gap-2">
//             <button
//               className="bg-red-500 px-3 py-1 text-white rounded"
//               onClick={() => {
//                 setUsers((prev) => prev.filter((u) => u.id !== id));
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
//     setUsers(
//       users.map((user) => (user.id === editingUser.id ? editingUser : user))
//     );
//     setEditingUser(null);
//   };

//   // ADD USER
//   const handleAddUser = () => {
//     if (!newUser.name || !newUser.email) {
//       toast.error("Name and email are required ❌");
//       return;
//     }

//     setUsers([
//       ...users,
//       {
//         id: Date.now(), // simple unique id
//         ...newUser,
//       },
//     ]);
//     toast.success("User added successfully ✅");
//     setNewUser({ name: "", email: "", status: "Active" });
//     setIsAdding(false);
//   };

//   return (
//     <div>
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold text-gray-800">Users</h1>
//         {can(currentUser.role, "add") && (
//           <button
//             onClick={() => setIsAdding(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//           >
//             + Add User
//           </button>
//         )}
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-xl shadow overflow-x-auto">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
//             <tr>
//               <th className="px-6 py-3 text-left">Name</th>
//               <th className="px-6 py-3 text-left">Email</th>

//               <th className="px-6 py-3 text-left">Status</th>
//               {can(currentUser.role, "edit") && (
//                 <th className="px-6 py-3 text-left">Actions</th>
//               )}
//             </tr>
//           </thead>

//           <tbody>
//             {users.map((user) => (
//               <tr key={user.id} className="border-b hover:bg-gray-50">
//                 <td className="px-6 py-4 font-medium">{user.name}</td>
//                 <td className="px-6 py-4">{user.email}</td>

//                 <td className="px-6 py-4">
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                       user.status === "Active"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-red-100 text-red-700"
//                     }`}
//                   >
//                     {user.status}
//                   </span>
//                 </td>
//                 {can(currentUser.role, "edit") && (
//                   <td className="px-6 py-4 space-x-3">
//                     {can(currentUser.role, "edit") && (
//                       <button
//                         onClick={() => setEditingUser(user)}
//                         className="text-blue-600 hover:underline"
//                       >
//                         Edit
//                       </button>
//                     )}

//                     {can(currentUser.role, "delete") && (
//                       <button
//                         onClick={() => handleDelete(user.id)}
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

//       {/* ADD USER MODAL */}
//       {isAdding && can(currentUser.role, "add") && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-xl w-full max-w-md">
//             <h2 className="text-xl font-bold mb-4">Add User</h2>

//             <input
//               className="w-full border p-2 rounded mb-3"
//               placeholder="Name"
//               value={newUser.name}
//               onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
//             />

//             <input
//               className="w-full border p-2 rounded mb-3"
//               placeholder="Email"
//               value={newUser.email}
//               onChange={(e) =>
//                 setNewUser({ ...newUser, email: e.target.value })
//               }
//             />

//             <select
//               className="w-full border p-2 rounded mb-4"
//               value={newUser.status}
//               onChange={(e) =>
//                 setNewUser({ ...newUser, status: e.target.value })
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
//                 onClick={handleAddUser}
//                 className="px-4 py-2 bg-blue-600 text-white rounded"
//               >
//                 Add
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT USER MODAL */}
//       {editingUser && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-xl w-full max-w-md">
//             <h2 className="text-xl font-bold mb-4">Edit User</h2>

//             <input
//               className="w-full border p-2 rounded mb-3"
//               value={editingUser.name}
//               onChange={(e) =>
//                 setEditingUser({ ...editingUser, name: e.target.value })
//               }
//             />

//             <input
//               className="w-full border p-2 rounded mb-3"
//               value={editingUser.email}
//               onChange={(e) =>
//                 setEditingUser({ ...editingUser, email: e.target.value })
//               }
//             />

//             <select
//               className="w-full border p-2 rounded mb-4"
//               value={editingUser.status}
//               onChange={(e) =>
//                 setEditingUser({ ...editingUser, status: e.target.value })
//               }
//             >
//               <option>Active</option>
//               <option>Inactive</option>
//             </select>

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setEditingUser(null)}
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

import { useCallback, useEffect, useMemo, useState } from "react";
import CommonTable from "../../components/CommonTable";
import useSaveHandler from "../../components/useSaveHandler";
import {
  addUserApi,
  deleteUserApi,
  getUserList,
  updateUserApi,
} from "../../apis/usersApis";
import CommonFormModal from "../../components/CommonFormModal";
import { useSelector } from "react-redux";

import DynamicForm from "../../components/Form/DynamicForm";
import { buildColumnsFromData } from "../../utils/buildColumnsFromData";
import { can } from "../../config/permissions";
import { getRolesList } from "../../apis/rolesApis";
import { toast } from "react-toastify";
import { Await } from "react-router-dom";
import { getProperties } from "../../apis/PropertiesApis";
// import { toast } from "react-toastify";

// const ROLE_PERMISSIONS = {
//   Admin: ["view", "add", "edit", "delete"],
//   User: ["view"],
//   "Super Admin": ["view", "add", "edit", "delete"],
//   "company admin": ["view", "add", "edit", "delete"],
// };

// const can = (role, permission) => ROLE_PERMISSIONS[role]?.includes(permission);

// const initialUsers = [
//   { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
//   { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Inactive" },
// ];
const mapUser = (u, loggedInRole, roles = []) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  contact: u.contact,
  role:
    u.role?.role_name || roles.find((r) => r.id == u.role_id)?.role_name || "-",
  role_id: u.role_id,
  status: Number(u.is_active) === 1 ? "Active" : "Inactive",
  property_ids: u.properties.map((p) => p.id) || [],

  ...(loggedInRole === "Super Admin" && {
    company: u.company?.name || "-",
  }),
});
export default function Users() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [showProperties, setShowProperties] = useState(false);
  // const [userColumns, setUsercolumns] = useState([]);
  // const [users, setUsers] = useState(initialUsers);
  const role = useSelector((state) => state.auth.role);
  const token = useSelector((state) => state.auth.token);

  console.log(token, "rotokenle");
  const [editingUser, setEditingUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [addUser, setAddUser] = useState(false);
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    status: "Active",
    property_ids: [],
  });

  // const userColumns = [
  //   {
  //     key: "name",
  //     label: "Name",
  //     type: "input",
  //   },
  //   {
  //     key: "email",
  //     label: "Email",
  //     type: "input",
  //     inputType: "email",
  //   },
  //   {
  //     key: "status",
  //     label: "Status",
  //     type: "select",
  //     options: ["Active", "Inactive"],
  //   },
  // ]
  // console.log(userColumns, "userColumns");

  const { handleSave } = useSaveHandler({
    dataSetter: setUsers,
    form,
    setForm,
    editingItem: editingUser,
    setEditingItem: setEditingUser,
    closeModal: () => setShowModal(false),
    validate: (f) => (!f.name || !f.email ? "Name & Email required ❌" : null),
    entityName: "User",
    apiAdd: addUserApi,
    apiUpdate: updateUserApi,
    // mapResponseToItem: mapUser,
    mapResponseToItem: (item) => mapUser(item, role, roles, properties),
  });
  // useEffect(() => {
  //   if (!role) return;
  //   getUserList()
  //     // getUsers()
  //     .then((res) => {
  //       const list = Array.isArray(res?.data)
  //         ? res.data
  //         : Array.isArray(res)
  //           ? res
  //           : [];

  //       if (list.length === 0) {
  //         setUsers([]);
  //         setUsercolumns([]);
  //         return;
  //       }
  //       const mappedUsers = list.map((u) => {
  //         const user = {
  //           id: u.id,
  //           name: u.name,
  //           email: u.email,
  //           contact: u.contact,
  //           role: u.role?.role_name || "-",
  //           status: u.is_active ? "Active" : "Inactive",
  //         };

  //         // ✅ show company ONLY for Super Admin
  //         if (role === "Super Admin") {
  //           user.company = u.company?.name || "-";
  //         }

  //         return user;
  //       });
  //       setUsers(mappedUsers);
  //       setUsercolumns(buildColumnsFromData(mappedUsers));
  //       console.log(res, "resss");
  //     })
  //     .catch((e) => {
  //       console.error("Failed to fetch users", e);
  //     })
  //     .finally(() => setLoading(false));
  // }, [role]);

  // useEffect(() => {
  //   let isMounted = true;

  //   const fetchUsers = async () => {
  //     const res = await getUserList({ name: "" });

  //     // adjust if API returns { data: [...] }
  //     const list = Array.isArray(res) ? res : res?.data;

  //     if (isMounted && Array.isArray(list)) {
  //       const mappedUsers = list
  //         .filter((u) => !u.isDeleted)
  //         .map((u) => ({
  //           id: u.id,
  //           name: u.name,
  //           email: u.email,
  //           status: u.isActive ? "Active" : "Inactive",
  //         }));

  //       setUsers(mappedUsers);
  //     }
  //   };

  //   fetchUsers();

  //   return () => {
  //     isMounted = false;
  //   };
  // }, []);
  // --------------
  // useEffect(() => {
  //   let mounted = true;

  //   getUserList()
  //     .then((list) => {
  //       if (!mounted) return;

  //       setUsers(
  //         list
  //           .filter((u) => !u.isDeleted)
  //           .map((u) => ({
  //             id: u.id,
  //             name: u.name,
  //             email: u.email,
  //             status: u.isActive ? "Active" : "Inactive",
  //           }))
  //       );
  //     })
  //     .catch((e) => {
  //       toast.error(e?.message || "Failed to fetch users ❌");
  //     })
  //     .finally(() => {
  //       if (mounted) setLoading(false);
  //     });

  //   return () => {
  //     mounted = false;
  //   };
  // }, []);

  // 🔹 handlers (optional but good)
  // useEffect(() => {
  //   getUsers()
  //     .then((response) => {
  //       const list = response?.data?.data || [];

  //       const mappedUsers = list.map((u) => ({
  //         id: u.id,
  //         name: u.name,
  //         email: u.email,
  //         contact: u.contact,
  //         role: u.role?.role_name || "-",
  //         company: u.company?.name || "-",
  //         status: u.is_active ? "Active" : "Inactive",
  //       }));

  //       setUsers(mappedUsers);

  //       setUsercolumns(buildColumnsFromData(mappedUsers));
  //     })
  //     .catch((e) => {
  //       console.error("Failed to fetch users", e);
  //     })
  //     .finally(() => setLoading(false));
  // }, []);

  useEffect(() => {
    if (!role) return;

    const fetchUsers = async () => {
      try {
        setLoading(true);

        const res = await getUserList();
        // console.log(first)
        const list = Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res)
            ? res
            : [];

        // const mappedUsers = list.map((u) => {
        //   const user = {
        //     id: u.id,
        //     name: u.name,
        //     email: u.email,
        //     contact: u.contact,
        //     role: u.role?.role_name || "-",
        //     status: u.is_active ? "Active" : "Inactive",
        //   };
        const mappedUsers = list.map((u) =>
          mapUser(u, role, roles, properties),
        );
        console.log(mappedUsers, "mappedUsers");

        setUsers(mappedUsers);
      } catch (error) {
        console.error("Failed to fetch users:", error);
        setUsers([]); // optional safety
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [role, roles, properties]);

  const handleAdd = useCallback(() => {
    setForm({ name: "", email: "", status: "Active" });
    setEditingUser(null);
    setAddUser(true);
    setShowModal(true);
  }, [setForm, setEditingUser, setShowModal]);

  // const handleEdit = useCallback(
  //   (user) => {
  //     console.log(user, "user_in_handleEdit");
  //     setEditingUser(user);
  //     // setForm(user);

  //     setForm({
  //       ...user,
  //       property_ids: user.property_ids || [],
  //     });
  //     setShowModal(true);
  //     setAddUser(false);
  //   },
  //   [setEditingUser, setForm, setShowModal],
  // );

  // const handleDelete = useCallback(
  //   async (id) => {
  //     await deleteUserApi(id);
  //     setUsers((prev) => prev.filter((u) => u.id !== id));
  //   },
  //   [setUsers],
  // );
  // const handleEdit = useCallback(
  //   async (id) => {
  //     try {
  //       const res = await getUserByIdApi(id); // 🔥 new API
  //       const user = mapUser(res.data, role, roles, properties);

  //       setEditingUser(user);
  //       setForm({
  //         ...user,
  //         property_ids: user.property_ids || [],
  //       });

  //       setShowModal(true);
  //       setAddUser(false);
  //     } catch (e) {
  //       toast.error("Failed to load user ❌");
  //     }
  //   },
  //   [role, roles, properties],
  // );

  const handleDelete = useCallback(
    async (id) => {
      try {
        await deleteUserApi(id);

        setUsers((prev) => prev.filter((u) => u.id !== id));

        toast.success("User deleted successfully ✅");
      } catch (error) {
        console.error(error);
        toast.error("Failed to delete user ❌");
      }
    },
    [setUsers],
  );
  const handleChange = (name, value) => {
    console.log(name, value, "namevalue");
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const closeModal = () => {
    setEditingUser(null);
    setShowModal(false);
  };
  const roleOptions = roles.map((role) => ({
    label: role.role_name,
    value: role.id,
  }));
  const propertyOptions = properties.map((p) => ({
    label: p.property_name,
    value: p.property_id,
  }));

  useEffect(() => {
    const fetchRoles = async () => {
      const res = await getRolesList();
      console.log(res.data, "roleslist");
      if (res.status === 201) {
        setRoles(res.data);
      }
    };
    fetchRoles();
  }, []);
  const userColumns = useMemo(() => {
    if (!users.length) return [];

    return buildColumnsFromData(users, {
      roleOptions,
      propertyOptions,
      companyOptions: [],
      isAddUser: addUser,
    });
  }, [users, roleOptions, addUser, propertyOptions]);
  useEffect(() => {
    const getPropertiesData = async () => {
      try {
        const properties = await getProperties();
        setProperties(properties);
        setShowProperties(true);
      } catch (error) {
        console.error("Failed to fetch properties:", error);
      }
    };
    getPropertiesData();
  }, []);
  console.log(form, "formmm in user");
  console.log(userColumns, "userColumns");
  return (
    <>
      {loading ? (
        <div className="p-6 text-center">Loading users...</div>
      ) : (
        <CommonTable
          title="Users"
          columns={userColumns}
          data={users}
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
        title={editingUser ? "Edit User" : "Add User"}
        onClose={closeModal}
        onSave={handleSave}
      >
        {/* <CommonInput
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <CommonInput
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <CommonSelect
          name="status"
          value={form.status}
          options={["Active", "Inactive"]}
          onChange={handleChange}
        /> */}
        <DynamicForm
          columns={userColumns}
          form={form}
          onChange={handleChange}
          editingItem={editingUser}
          showProperties={showProperties}
        />
      </CommonFormModal>
    </>
  );
}
