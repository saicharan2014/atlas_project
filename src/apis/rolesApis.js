import APIKit from "../Allapis/Apikit/apikit";

// ADD ROLE
export const addRoleApi = async (body) => {
  const res = await APIKit.post("/roles/addRoles", body);
  console.log(res, "res in add api");
  return {
    message: res.data.data.message,
    data: res.data.data,
  };
};

// UPDATE ROLE
export const updateRoleApi = async (id, body) => {
  console.log(id, "id");
  console.log(body, "body");
  const res = await APIKit.patch(`/roles/update/${id}`, body);

  return {
    status: res.status,
    message: res.data.message,
    data: res.data.data,
  };
};

// DELETE ROLE (SOFT DELETE)
export const deleteRoleApi = async (id) => {
  const res = await APIKit.delete(`/roles/delete/${id}`);
  // console.log(res, "res_from_del");
  return {
    message: res.data.message,
  };
};
// export const getRolesList = async () => {
//   const res = await APIKit.get("/roles/getRoles");
//   return res.data.data; // adjust if backend response differs
// };
export const getRolesList = async () => {
  try {
    const res = await APIKit.get("/roles/getRoles");
    // const roles = res.data.data.map((role) => ({
    //   role_name: role.role_name,
    //   status: role.is_active == true ? "Active" : "Inactive",
    // }));
    return {
      status: res.status,
      message: res.data.message,
      data: res.data.data,
    };
  } catch (error) {
    return {
      status: error?.response?.status || 500,
      message: error?.response?.data?.message || "Failed to fetch roles",
      error: true,
    };
  }
};


// const API = "https://api.jsonbin.io/v3/b/696f2a0443b1c97be93c4d8b ";
// export const getRoles = () => axios.get(API);
