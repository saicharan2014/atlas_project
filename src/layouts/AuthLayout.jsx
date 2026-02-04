import { Outlet } from "react-router-dom";
import logo from "../assets/edyfi_logo_w.svg";

// AuthLayout component that serves as a layout for authentication pages
export default function AuthLayout() {
  return (

    // Main container for the authentication layout
    <div className="d-flex p-3 align-items-stretch vh-100 ">

      {/* Left side container for the logo */}
      <div className=" col default bg-edy-blue flex-1 d-flex justify-content-center align-items-center rounded-4">
        <img src={logo} alt="Logo" className="img-fluid" width={'50%'}/>
      </div>

      {/* Right side container for the form */}
      <div className=" col form-container flex-1">
        <Outlet />
      </div>
    </div>

  );
}
