// import { useState } from "react";
// import { toast } from "react-toastify";

// const ROLE_PERMISSIONS = {
//   Admin: ["view", "add", "edit", "delete"],
//   User: ["view"],
// };

// const can = (role, permission) => ROLE_PERMISSIONS[role]?.includes(permission);

// const initialCompanies = [
//   {
//     id: 1,
//     name: "GreenMan Technologies",
//     email: "info@greenman.com",
//     location: "Hyderabad",
//     status: "Active",
//   },
//   {
//     id: 2,
//     name: "BlueSky Solutions",
//     email: "contact@bluesky.com",
//     location: "Bangalore",
//     status: "Active",
//   },
//   {
//     id: 3,
//     name: "NextGen Corp",
//     email: "support@nextgen.com",
//     location: "Pune",
//     status: "Inactive",
//   },
// ];

// export default function Company() {
//   const [companies, setCompanies] = useState(initialCompanies);
//   const [editingCompany, setEditingCompany] = useState(null);
//   const [isAdding, setIsAdding] = useState(false);

//   const currentUser = {
//     role: localStorage.getItem("role") || "User",
//   };

//   const [newCompany, setNewCompany] = useState({
//     name: "",
//     email: "",
//     location: "",
//     status: "Active",
//   });

//   // DELETE
//   const handleDelete = (id) => {
//     toast(
//       ({ closeToast }) => (
//         <div>
//           <p className="mb-2">Delete this company?</p>
//           <div className="flex gap-2">
//             <button
//               className="bg-red-500 px-3 py-1 text-white rounded"
//               onClick={() => {
//                 setCompanies((prev) => prev.filter((c) => c.id !== id));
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
//     setCompanies(
//       companies.map((c) => (c.id === editingCompany.id ? editingCompany : c))
//     );
//     setEditingCompany(null);
//     toast.success("Company updated ✅");
//   };

//   // ADD COMPANY
//   const handleAddCompany = () => {
//     if (!newCompany.name || !newCompany.email) {
//       toast.error("Name and email are required ❌");
//       return;
//     }

//     setCompanies([
//       ...companies,
//       {
//         id: Date.now(),
//         ...newCompany,
//       },
//     ]);

//     toast.success("Company added successfully ✅");
//     setNewCompany({
//       name: "",
//       email: "",
//       location: "",
//       status: "Active",
//     });
//     setIsAdding(false);
//   };

//   return (
//     <div>
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold text-gray-800">Companies</h1>

//         {can(currentUser.role, "add") && (
//           <button
//             onClick={() => setIsAdding(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//           >
//             + Add Company
//           </button>
//         )}
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-xl shadow overflow-x-auto">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
//             <tr>
//               <th className="px-6 py-3 text-left">Company</th>
//               <th className="px-6 py-3 text-left">Email</th>
//               <th className="px-6 py-3 text-left">Location</th>
//               <th className="px-6 py-3 text-left">Status</th>
//               {can(currentUser.role, "edit") && (
//                 <th className="px-6 py-3 text-left">Actions</th>
//               )}
//             </tr>
//           </thead>

//           <tbody>
//             {companies.map((company) => (
//               <tr key={company.id} className="border-b hover:bg-gray-50">
//                 <td className="px-6 py-4 font-medium">{company.name}</td>
//                 <td className="px-6 py-4">{company.email}</td>
//                 <td className="px-6 py-4">{company.location}</td>
//                 <td className="px-6 py-4">
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                       company.status === "Active"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-red-100 text-red-700"
//                     }`}
//                   >
//                     {company.status}
//                   </span>
//                 </td>

//                 {can(currentUser.role, "edit") && (
//                   <td className="px-6 py-4 space-x-3">
//                     <button
//                       onClick={() => setEditingCompany(company)}
//                       className="text-blue-600 hover:underline"
//                     >
//                       Edit
//                     </button>

//                     {can(currentUser.role, "delete") && (
//                       <button
//                         onClick={() => handleDelete(company.id)}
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

//       {/* ADD COMPANY MODAL */}
//       {isAdding && can(currentUser.role, "add") && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-xl w-full max-w-md">
//             <h2 className="text-xl font-bold mb-4">Add Company</h2>

//             <input
//               className="w-full border p-2 rounded mb-3"
//               placeholder="Company Name"
//               value={newCompany.name}
//               onChange={(e) =>
//                 setNewCompany({ ...newCompany, name: e.target.value })
//               }
//             />

//             <input
//               className="w-full border p-2 rounded mb-3"
//               placeholder="Email"
//               value={newCompany.email}
//               onChange={(e) =>
//                 setNewCompany({ ...newCompany, email: e.target.value })
//               }
//             />

//             <input
//               className="w-full border p-2 rounded mb-3"
//               placeholder="Location"
//               value={newCompany.location}
//               onChange={(e) =>
//                 setNewCompany({ ...newCompany, location: e.target.value })
//               }
//             />

//             <select
//               className="w-full border p-2 rounded mb-4"
//               value={newCompany.status}
//               onChange={(e) =>
//                 setNewCompany({ ...newCompany, status: e.target.value })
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
//                 onClick={handleAddCompany}
//                 className="px-4 py-2 bg-blue-600 text-white rounded"
//               >
//                 Add
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT COMPANY MODAL */}
//       {editingCompany && can(currentUser.role, "edit") && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-xl w-full max-w-md">
//             <h2 className="text-xl font-bold mb-4">Edit Company</h2>

//             <input
//               className="w-full border p-2 rounded mb-3"
//               value={editingCompany.name}
//               onChange={(e) =>
//                 setEditingCompany({
//                   ...editingCompany,
//                   name: e.target.value,
//                 })
//               }
//             />

//             <input
//               className="w-full border p-2 rounded mb-3"
//               value={editingCompany.email}
//               onChange={(e) =>
//                 setEditingCompany({
//                   ...editingCompany,
//                   email: e.target.value,
//                 })
//               }
//             />

//             <input
//               className="w-full border p-2 rounded mb-3"
//               value={editingCompany.location}
//               onChange={(e) =>
//                 setEditingCompany({
//                   ...editingCompany,
//                   location: e.target.value,
//                 })
//               }
//             />

//             <select
//               className="w-full border p-2 rounded mb-4"
//               value={editingCompany.status}
//               onChange={(e) =>
//                 setEditingCompany({
//                   ...editingCompany,
//                   status: e.target.value,
//                 })
//               }
//             >
//               <option>Active</option>
//               <option>Inactive</option>
//             </select>

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setEditingCompany(null)}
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

// const initialCompanies = [
//   {
//     id: 1,
//     name: "GreenMan Technologies",
//     email: "info@greenman.com",
//     location: "Hyderabad",
//     status: "Active",
//   },
//   {
//     id: 2,
//     name: "BlueSky Solutions",
//     email: "contact@bluesky.com",
//     location: "Bangalore",
//     status: "Active",
//   },
//   {
//     id: 3,
//     name: "NextGen Corp",
//     email: "support@nextgen.com",
//     location: "Pune",
//     status: "Inactive",
//   },
// ];

// export default function Company() {
//   const role = localStorage.getItem("role") || "Admin";

//   const [companies, setCompanies] = useState(initialCompanies);
//   const [editingCompany, setEditingCompany] = useState(null);
//   const [showAddModal, setShowAddModal] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     location: "",
//     status: "Active",
//   });

//   const columns = [
//     { key: "name", label: "Company" },
//     { key: "email", label: "Email" },
//     { key: "location", label: "Location" },
//     { key: "status", label: "Status" },
//   ];

//   // DELETE
//   const handleDelete = (id) => {
//     toast(
//       ({ closeToast }) => (
//         <div>
//           <p className="mb-2">Delete this company?</p>
//           <div className="flex gap-2">
//             <button
//               className="bg-red-500 px-3 py-1 text-white rounded"
//               onClick={() => {
//                 setCompanies((prev) => prev.filter((c) => c.id !== id));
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
//     if (!form.name || !form.email) {
//       toast.error("Company name & email are required ❌");
//       return;
//     }

//     if (editingCompany) {
//       setCompanies((prev) =>
//         prev.map((c) =>
//           c.id === editingCompany.id ? { ...form, id: c.id } : c
//         )
//       );
//       toast.success("Company updated ✅");
//     } else {
//       setCompanies((prev) => [...prev, { id: Date.now(), ...form }]);
//       toast.success("Company added ✅");
//     }

//     setForm({
//       name: "",
//       email: "",
//       location: "",
//       status: "Active",
//     });
//     setEditingCompany(null);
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
//         title="Companies"
//         columns={columns}
//         data={companies}
//         canAdd={can(role, "add")}
//         canEdit={can(role, "edit")}
//         canDelete={can(role, "delete")}
//         onAdd={() => {
//           setForm({
//             name: "",
//             email: "",
//             location: "",
//             status: "Active",
//           });
//           setShowAddModal(true);
//         }}
//         onEdit={(row) => {
//           setEditingCompany(row);
//           setForm(row);
//         }}
//         onDelete={handleDelete}
//         renderCell={renderCell}
//       />

//       {/* ADD / EDIT MODAL */}
//       {(showAddModal || editingCompany) && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-xl w-full max-w-md">
//             <h2 className="text-xl font-bold mb-4">
//               {editingCompany ? "Edit Company" : "Add Company"}
//             </h2>

//             <input
//               className="w-full border p-2 rounded mb-3"
//               placeholder="Company Name"
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//             />

//             <input
//               className="w-full border p-2 rounded mb-3"
//               placeholder="Email"
//               value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//             />

//             <input
//               className="w-full border p-2 rounded mb-3"
//               placeholder="Location"
//               value={form.location}
//               onChange={(e) => setForm({ ...form, location: e.target.value })}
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
//                   setEditingCompany(null);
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
import { useCallback, useEffect, useState } from "react";
import CommonTable from "../../components/CommonTable";
import useSaveHandler from "../../components/useSaveHandler";
import {
  addCompanyApi,
  deleteCompanyApi,
  getCompanies,
  // getCompanyList,
  updateCompanyApi,
} from "../../apis/companyApis";

import CommonFormModal from "../../components/CommonFormModal";

import DynamicForm from "../../components/Form/DynamicForm";
import { buildColumnsFromData } from "../../utils/buildColumnsFromData";
import { useSelector } from "react-redux";
import { can } from "../../config/permissions";
// const ROLE_PERMISSIONS = {
//   Admin: ["view", "add", "edit", "delete"],
//   User: ["view"],
//   "Super Admin": ["view", "add", "edit", "delete"],
//   "company admin": ["view", "add", "edit", "delete"],
// };

// const can = (role, permission) => ROLE_PERMISSIONS[role]?.includes(permission);

// const initialCompanies = [
//   {
//     id: 1,
//     name: "GreenMan Technologies",
//     email: "info@greenman.com",
//     location: "Hyderabad",
//     status: "Active",
//   },
//   {
//     id: 2,
//     name: "BlueSky Solutions",
//     email: "contact@bluesky.com",
//     location: "Bangalore",
//     status: "Active",
//   },
//   {
//     id: 3,
//     name: "NextGen Corp",
//     email: "support@nextgen.com",
//     location: "Pune",
//     status: "Inactive",
//   },
// ];

export default function Company() {
  console.log("🔁 Company component rendered");
  // const role = localStorage.getItem("role") || "Admin";
  const [loading, setLoading] = useState(true);
  const role = useSelector((state) => state.auth.role);
  const [companies, setCompanies] = useState([]);
  const [editingCompany, setEditingCompany] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [companyColumns, setCompanycolumns] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    location: "",
    status: "Active",
  });

  // const companyColumns = [
  //   {
  //     key: "name",
  //     label: "Company Name",
  //     type: "input",
  //   },
  //   {
  //     key: "email",
  //     label: "Email",
  //     type: "input",
  //     inputType: "email",
  //   },
  //   {
  //     key: "location",
  //     label: "Location",
  //     type: "input",
  //   },
  //   {
  //     key: "status",
  //     label: "Status",
  //     type: "select",
  //     options: ["Active", "Inactive"],
  //   },
  // ];

  const { handleSave } = useSaveHandler({
    dataSetter: setCompanies,
    form,
    setForm,
    editingItem: editingCompany,
    setEditingItem: setEditingCompany,
    closeModal: () => setShowModal(false),
    entityName: "Company",
    validate: (f) =>
      !f.name || !f.email ? "Company name & email are required ❌" : null,
    apiAdd: addCompanyApi,
    apiUpdate: updateCompanyApi,
  });
  // useEffect(() => {
  //   let mounted = true;

  //   getCompanyList()
  //     .then((list) => {
  //       if (!mounted) return;
  //       setCompanies(
  //         list.map((c) => ({
  //           id: c.id,
  //           name: c.name,
  //           email: c.email,
  //           location: c.location,
  //           status: c.isActive ? "Active" : "Inactive",
  //         }))
  //       );
  //     })
  //     .catch(() => {})
  //     .finally(() => {
  //       if (mounted) setLoading(false);
  //     });

  //   return () => {
  //     mounted = false;
  //   };
  // }, []);
  useEffect(() => {
    getCompanies()
      .then((response) => {
        const data = response.data.record; // 👈 JSONBin

        setCompanies(data);
        setCompanycolumns(buildColumnsFromData(data));
      })
      .catch((error) => {
        console.error("Error fetching companies:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  const handleAdd = useCallback(() => {
    setForm({
      name: "",
      email: "",
      location: "",
      status: "Active",
    });
    setEditingCompany(null);
    setShowModal(true);
  }, [setForm, setEditingCompany, setShowModal]);
  const handleEdit = useCallback(
    (row) => {
      setEditingCompany(row);
      setForm(row);
      setShowModal(true);
    },
    [setEditingCompany, setForm, setShowModal]
  );

  const handleDelete = useCallback(
    async (id) => {
      await deleteCompanyApi(id);
      setCompanies((prev) => prev.filter((c) => c.id !== id));
    },
    [setCompanies]
  );

  const handleChange = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const closeModal = () => {
    setEditingCompany(null);
    setShowModal(false);
  };
  return (
    <>
      {loading ? (
        <div className="p-6 text-center">Loading companies...</div>
      ) : (
        <CommonTable
          title="Companies"
          columns={companyColumns}
          data={companies}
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
        title={editingCompany ? "Edit Company" : "Add Company"}
        onClose={closeModal}
        onSave={handleSave}
      >
        {/* <CommonInput
          name="name"
          placeholder="Company Name"
          value={form.name}
          onChange={handleChange}
        />

        <CommonInput
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <CommonInput
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
        />

        <CommonSelect
          name="status"
          value={form.status}
          options={["Active", "Inactive"]}
          onChange={handleChange}
        /> */}
        <DynamicForm
          columns={companyColumns}
          form={form}
          onChange={handleChange}
          editingItem={editingCompany}
        />
      </CommonFormModal>
    </>
  );
}
