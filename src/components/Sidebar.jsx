import { Link } from "react-router-dom";

import logo from "../assets/main_logo.jpg";
// import { useState } from "react";
import { logout } from "../Store/authRedux/authSlice";
// import { logout } from "../utils/auth";
import { useDispatch, useSelector } from "react-redux";
export default function Sidebar() {
  // const navigate = useNavigate();
  const role = useSelector((state) => state.auth.role);

  const handleLogout = () => {
    dispatch(logout());
  };
  const dispatch = useDispatch();
  // const handleLogout = async () => {
  //   const { toast } = await import("react-toastify");
  //   localStorage.removeItem("isLoggedIn"); // or token
  //   localStorage.removeItem("role");

  //   toast.success("Logged out successfully");

  //   setTimeout(() => {
  //     navigate("/");
  //   }, 1000); // small delay so toast is visible
  // };

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-6 flex flex-col">
      {/* Top Section */}
      <div>
        {/* LOGO */}
        <div className="flex items-center gap-3 mb-8">
          <img
            src={logo}
            alt="Logo"
            width="40"
            height="40"
            loading="lazy"
            decoding="async"
            className="rounded"
          />

          <h2 className="text-2xl font-bold">{role}</h2>
        </div>

        <nav className="space-y-4">
          <Link className="block hover:text-blue-400" to="/dashboard">
            Dashboard
          </Link>
          <Link className="block hover:text-blue-400" to="/dashboard/users">
            Users
          </Link>
          {/* 🔐 ROLES – ADMIN ONLY */}
          {(role === "Super Admin" || role === "company admin") && (
            <Link className="block hover:text-blue-400" to="/dashboard/roles">
              Roles
            </Link>
          )}
          {/* Company – Admin & Manager */}
          {(role === "company admin" || role === "Super Admin") && (
            <Link className="block hover:text-blue-400" to="/dashboard/company">
              Company
            </Link>
          )}

          {(role === "company admin" || role === "Super Admin") && (
            <Link
              className="block hover:text-blue-400"
              to="/dashboard/properties"
            >
              Propertise
            </Link>
          )}
        </nav>
      </div>

      {/* Bottom Logout */}
      <button
        onClick={handleLogout}
        // onClick={logout}
        className="
          mt-auto
          flex items-center gap-2
          px-4 py-2
          bg-red-500
          rounded-lg
          hover:bg-red-600
          transition
        "
      >
        Logout
      </button>
    </aside>
  );
}
