import axios from "axios";

const API = "https://api.jsonbin.io/v3/b/696f4cc7d0ea881f4077e9aa";
export const getWidgets = () => axios.get(API);
