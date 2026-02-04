// import axios from "axios";
import APIKit from "../Allapis/Apikit/apikit";
export const getProperties = async () => {
  const res = await APIKit.get("/property/getProperties");
  console.log(res, "res_in_getProperties");
  return res.data.data;
};
// const API = "https://api.jsonbin.io/v3/b/697c813aae596e708f030d69";

// export const getProperties = () => axios.get(API);
export const addPropertyApi = async (body) => {
  const res = await APIKit.post("/property/addProperty", body);
  console.log(res, "res in add api");
  return {
    message: res.data.data.message,
    data: res.data.data,
  };
};
