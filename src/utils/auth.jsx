import { jwtDecode } from "jwt-decode";

export const getToken = () => {
  return localStorage.getItem("token");
};

export const getUser = () => {
  const token = getToken();
  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
};

export const isTokenExpired = () => {
  const user = getUser();
  if (!user?.exp) return true;

  return user.exp * 1000 < Date.now();
};

export const isAuthenticated = () => {
  const token = getToken();
  if (!token) return false;

  return !isTokenExpired();
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  window.location.replace("/");
};

export const getRoleFromToken = (token) => {
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    console.log(decoded, "decoded");
    // ✅ safely read role name
    const roleName = decoded?.role_name || null;
    console.log(roleName, "rolename");
    return roleName;
  } catch (error) {
    console.error("Invalid JWT token", error);
    return null;
  }
};

export const isLoggedIn = () => {
  return localStorage.getItem("isLoggedIn") === "true";
};

export const getUserRole = () => {
  return localStorage.getItem("role");
};
