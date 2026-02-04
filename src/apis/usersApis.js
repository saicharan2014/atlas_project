import APIKit from "../Allapis/Apikit/apikit";

// GET USERS
export const getUserList = async () => {
  const res = await APIKit.get("/users/getUsers");
  console.log(res.data.data, "getUserList");
  // return ONLY users array
  return res.data.data;
};

// // ADD USER
// export const addUserApi = async (body) => {
//   try {
//     const res = await APIKit.post("/users/signUp", body);

//     return {
//       status: res.status,
//       message: res.data.message,
//       data: {
//         id: res.data.data.id,
//         name: res.data.data.name,
//         email: res.data.data.email,
//         contact: res.data.data.contact,
//         status: res.data.data.status,
//       },
//     };
//   } catch (e) {
//     return e.response ? e.response : e;
//   }
// };
export const addUserApi = async (body) => {
  try {
    const res = await APIKit.post("/users/addUser", body);
    console.log(res.data.data, "res_in_addUserApi");
    return {
      status: res.status,
      message: res.data.message,
      data: res.data.data,

      // ✅ return backend user directly
    };
  } catch (error) {
    return {
      status: error?.response?.status || 500,
      message:
        error?.response?.data?.message ||
        "Something went wrong while creating user",
      error: true,
    };
  }
};

// UPDATE USER
// export const updateUserApi = async (id, body) => {
//   const res = await APIKit.patch(`/users/updateUser/${id}`, body);
//   return {
//     id: res.data.data.id,
//     name: res.data.data.name,
//     email: res.data.data.email,
//     role: res.data.data.role,
//   };
// };
export const updateUserApi = async (id, body) => {
  const res = await APIKit.patch(`/users/updateUser/${id}`, body);
  console.log(res, "res in updateUserApi");
  return {
    message: res.message,
    data: res.data,
  }; // return ONLY updated fields
};

// DELETE USER (SOFT DELETE)
export const deleteUserApi = async (id) => {
  return APIKit.delete(`/users/delete/${id}`);
};

// const API = "https://api.jsonbin.io/v3/b/6972056343b1c97be9417c0d";

// export const getUsers = () => axios.get(API);
