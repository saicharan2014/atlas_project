export const ROLE_PERMISSIONS = {
  Admin: ["view", "add", "edit", "delete"],
  User: ["view"],
  "Super Admin": ["view", "add", "edit", "delete"],
  "company admin": ["view", "add", "edit", "delete"],
};

export const can = (role, permission) => {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.includes(permission);
};
