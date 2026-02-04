import axios from "axios";
import { store } from "../../Store/index.js";
let APIKit = axios.create({
  baseURL: "https://harmless-gator-upward.ngrok-free.app/api",
  // baseURL: 'https://nice-werewolf-adequate.ngrok-free.app/api'
  // baseURL: 'https://quick-equally-chigger.ngrok-free.app/api'
  // baseURL: 'https://nex-dev.azurewebsites.net/api'
});

APIKit.interceptors.request.use(
  (config) => {
    const token = store.getState().auth.token;
    console.log(token, "token");
    config.headers["ngrok-skip-browser-warning"] = "12321";
    if (token) {
      config.headers["Authorization"] = token;
    }
    return config;
  },
  (error) => {
    Promise.reject(error);
    console.log(error);
  }
);

export default APIKit;
