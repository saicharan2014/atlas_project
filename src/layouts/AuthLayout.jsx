import { Outlet } from "react-router-dom";
import logo from "../assets/main_logo.jpg";
export default function AuthLayout() {
  return (
    <div className="h-screen w-screen grid grid-cols-1 md:grid-cols-2">
      {/* LEFT */}
      <div className="hidden md:flex flex-col items-center justify-center bg-blue-600 text-white p-10">
        <img src={logo} alt="Logo" className="h-24 w-24 rounded-full mb-4" />
        <h1 className="text-4xl font-bold">Edyfi</h1>
      </div>
      <div className="min-h-screen flex items-center justify-center">
        <Outlet />
      </div>
    </div>
  );
}
