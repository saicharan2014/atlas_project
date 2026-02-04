import APIKit from "../../Allapis/Apikit/apikit";

export const signUpServer = async (body) => {
  try {
    const url = `/users/signUp`;
    const result = await APIKit.post(url, body);
    // StorageToken(result.data.result);
    return result;
  } catch (e) {
    return e.response ? e.response : e;
  }
};
