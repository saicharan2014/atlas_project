import React, { useEffect, useState } from "react";
import CommonTable from "../../components/CommonTable";

import { useSelector } from "react-redux";
import { can } from "../../config/permissions";
import { addPropertyApi, getProperties } from "../../apis/PropertiesApis";
import DynamicForm from "../../components/Form/DynamicForm";
import CommonFormModal from "../../components/CommonFormModal";
import useSaveHandler from "../../components/useSaveHandler";

const Propertise = () => {
  const [properties, setProperties] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({});
  const userColumns = [
    {
      key: "property_name",
      label: "Property Name",
      type: "input",
    },
    {
      key: "property_type",
      label: "Property Type",
      type: "input",
    },

    {
      key: "address",
      label: "Address",
      type: "input",
    },
    {
      key: "city",
      label: "City",
      type: "input",
    },
    {
      key: "post_code",
      label: "Post Code",
      type: "input",
    },
  ];

  const role = useSelector((state) => state.auth.role);
  useEffect(() => {
    const getprop = async () => {
      const res = await getProperties();
      console.log(res, "res_in_getProperties");
      setProperties(res);
    };

    getprop();
  }, []);

  const handleAdd = () => {
    setShowModal(true);
  };
  const handleEdit = (user) => {
    setShowModal(true);
    setEditingUser(user);
    setForm(user);
  };
  const handleDelete = () => {};
  console.log(properties, "properties");
  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
  };
  const handleChange = (name, value) => {
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };
  const { handleSave } = useSaveHandler({
    dataSetter: setProperties,
    form,
    setForm,
    editingItem: editingUser,
    setEditingItem: setEditingUser,
    closeModal: () => setShowModal(false),
    validate: (f) =>
      !f.property_name || !f.property_id
        ? "Property name & property id are required ❌"
        : null,
    entityName: "Property",
    apiAdd: addPropertyApi,
    apiUpdate: null,
    // mapResponseToItem: mapUser,
    // mapResponseToItem: (item) => mapUser(item, role, roles, properties),
  });
  return (
    <>
      <CommonTable
        title="Propertise"
        columns={userColumns}
        data={properties}
        canAdd={can(role, "add")}
        canEdit={can(role, "edit")}
        canDelete={can(role, "delete")}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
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
          //   showProperties={showProperties}
        />
      </CommonFormModal>
    </>
  );
};

export default Propertise;
