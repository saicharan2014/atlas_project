import APIKit from "../../Allapis/Apikit/apikit";
export const createPasswordServer = async (token, body) => {
  try {
    const url = `/users/create-password?token=${token}`;
    return await APIKit.post(url, body);
  } catch (e) {
    return e.response ? e.response : e;
  }
};
