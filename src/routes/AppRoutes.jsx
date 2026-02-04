import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import PageLoader from "../components/PageLoader";
import ForgotPassword from "../pages/auth/ForgotPassword/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword/ResetPassword";
import CreatePassword from "../pages/auth/CreatePassword/CreatePassword";
import Propertise from "../pages/Propertise/Propertise";

// Layouts (lazy)
const AuthLayout = lazy(() => import("../layouts/AuthLayout"));
const MainLayout = lazy(() => import("../layouts/MainLayout"));
const DashboardLayout = lazy(() => import("../layouts/DashboardLayout"));

// Pages (lazy)
const Login = lazy(() => import("../pages/auth/Login/Login"));
const Home = lazy(() => import("../pages/Home/Home"));
const Dashboard = lazy(() => import("../pages/Dashboard/Dashboard"));
const Users = lazy(() => import("../pages/User/Users"));
const Signup = lazy(() => import("../pages/auth/Signup/Signup"));
const Roles = lazy(() => import("../pages/Roles/Roles"));
const Company = lazy(() => import("../pages/Company/Company"));

// const AppRoutes = () => {
//   return (
//     <Suspense fallback={<div className="p-6 text-center">Loading...</div>}>
//       <Routes>
//         {/* PUBLIC (Login) */}
//         <Route element={<PublicRoute />}>
//           <Route element={<AuthLayout />}>
//             <Route path="/" element={<Login />} />
//             <Route path="/signup" element={<Signup />} />
//           </Route>
//         </Route>

//         {/* MAIN */}
//         <Route element={<MainLayout />}>
//           <Route path="/home" element={<Home />} />
//         </Route>

//         {/* PROTECTED DASHBOARD */}
//         <Route element={<ProtectedRoute />}>
//           <Route element={<DashboardLayout />}>
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/dashboard/users" element={<Users />} />
//             <Route path="/dashboard/roles" element={<Roles />} />
//             <Route path="/dashboard/company" element={<Company />} />
//           </Route>
//         </Route>
//       </Routes>
//     </Suspense>
//   );
// };

// export default AppRoutes;
const AppRoutes = () => {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route
            path="/"
            element={
              <Suspense fallback={<PageLoader text="Loading login..." />}>
                <Login />
              </Suspense>
            }
          />
          <Route
            path="/signup"
            element={
              <Suspense fallback={<PageLoader text="Loading signup..." />}>
                <Signup />
              </Suspense>
            }
          />
          {/* FORGOT PASSWORD */}
          <Route
            path="/forgot-password"
            element={
              <Suspense
                fallback={<PageLoader text="Loading forgot password..." />}
              >
                <ForgotPassword />
              </Suspense>
            }
          />

          {/* RESET PASSWORD */}
          <Route
            path="/reset-password"
            element={
              <Suspense
                fallback={<PageLoader text="Loading reset password..." />}
              >
                <ResetPassword />
              </Suspense>
            }
          />
          {/* CREATE PASSWORD */}
          <Route
            path="/create-password"
            element={
              <Suspense
                fallback={<PageLoader text="Loading create password..." />}
              >
                <CreatePassword />
              </Suspense>
            }
          />
        </Route>
      </Route>

      {/* MAIN */}
      <Route element={<MainLayout />}>
        <Route
          path="/home"
          element={
            <Suspense fallback={<PageLoader text="Loading home..." />}>
              <Home />
            </Suspense>
          }
        />
      </Route>
      {/* DASHBOARD */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route
            path="/dashboard"
            element={
              <Suspense fallback={<PageLoader text="Loading dashboard..." />}>
                <Dashboard />
              </Suspense>
            }
          />

          <Route
            path="m"
            element={
              <Suspense fallback={<PageLoader text="Loading users..." />}>
                <Users />
              </Suspense>
            }
          />

          <Route
            path="/dashboard/roles"
            element={
              <Suspense fallback={<PageLoader text="Loading roles..." />}>
                <Roles />
              </Suspense>
            }
          />

          <Route
            path="/dashboard/company"
            element={
              <Suspense fallback={<PageLoader text="Loading companies..." />}>
                <Company />
              </Suspense>
            }
          />
          <Route
            path="/dashboard/properties"
            element={
              <Suspense fallback={<PageLoader text="Loading companies..." />}>
                <Propertise />
              </Suspense>
            }
          />
        </Route>
      </Route>
    </Routes>
  );
};
export default AppRoutes;
