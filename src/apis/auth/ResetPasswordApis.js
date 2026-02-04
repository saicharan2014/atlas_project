import APIKit from "../../Allapis/Apikit/apikit";

export const resetPasswordServer = async (token, body) => {
  try {
    const url = `/users/reset-password?token=${token}`;

    const result = await APIKit.post(url, body);

    return result;
  } catch (e) {
    return e.response ? e.response : e;
  }
};
