import APIKit from "../../Allapis/Apikit/apikit";

export const forgotPasswordServer = async (body) => {
  try {
    const url = `/users/forgot-password`;

    const result = await APIKit.post(url, body);

    return result;
  } catch (e) {
    return e.response ? e.response : e;
  }
};
