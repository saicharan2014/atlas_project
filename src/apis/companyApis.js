import axios from "axios";
import APIKit from "../Allapis/Apikit/apikit";

// GET
export const getCompanyList = async () => {
  const res = await APIKit.get("/companies");
  return res.data.data; // adjust if backend response differs
};

// ADD
export const addCompanyApi = async (body) => {
  const res = await APIKit.post("/companies/add", body);
  return res.data.data;
};

// UPDATE
export const updateCompanyApi = async (id, body) => {
  const res = await APIKit.patch(`/companies/update/${id}`, body);
  return res.data.data;
};

// DELETE
export const deleteCompanyApi = async (id) => {
  await APIKit.delete(`/companies/delete/${id}`);
};

const API = "https://api.jsonbin.io/v3/b/696f2a9aae596e708fe82696 ";
export const getCompanies = () => axios.get(API);
