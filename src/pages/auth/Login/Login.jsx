// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Eye, EyeOff } from "lucide-react";

// import logo from "../../../assets/main_logo.jpg";
// // import { loginServer } from "../apis/LoginApis";
// import { Link } from "react-router-dom";
// export default function Login() {
//   console.log("🔁 Login component rendered");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   const navigate = useNavigate();
// const handleSubmit = async (e) => {
//   const { toast } = await import("react-toastify");
//   e.preventDefault();

//   if (loading) return; // 🛑 extra safety

//   setLoading(true);
//   // async function authenticate() {
//   //   try {
//   //     const response = await loginServer({ email, password });
//   //     console.log(response, "response");
//   //     if (response && response.data && response.data.token) {
//   //       toast.success("Login successful ✅");
//   //       localStorage.setItem("token", response.data.token);
//   //       localStorage.setItem("isLoggedIn", "true");
//   //       console.log(response.data.token, "response data token");
//   //       setTimeout(() => {
//   //         navigate("/dashboard");
//   //       }, 500);
//   //       setLoading(false);
//   //     }
//   //   } catch (error) {
//   //     console.error("Login error:", error);
//   //     return null;
//   //   }
//   // }

//   // authenticate();
//   let role = null;

//   if (email === "admin" && password === "atlas123") {
//     role = "Admin";
//   } else if (email === "user" && password === "atlas123") {
//     role = "User";
//   }

//   if (role) {
//     toast.success("Login successful");
//     localStorage.setItem("isLoggedIn", "true");
//     localStorage.setItem("role", role); // 🔥 STORE ROLE
//     setTimeout(() => {
//       navigate("/dashboard", { replace: true });
//     }, 500);
//     // small delay for UX
//   } else {
//     toast.error("Invalid email or password");
//     setLoading(false); // re-enable button
//   }
// };

//   return (
//     <div className="h-screen w-screen grid grid-cols-1 md:grid-cols-2">
//       {/* LEFT BRAND SECTION */}
//       <div className="hidden md:flex flex-col items-center justify-center bg-blue-600 text-white p-10">
//         <img
//           src={logo}
//           alt="Logo"
//           className="h-24 w-24 rounded-full mb-4"
//           loading="lazy"
//           decoding="async"
//         />
//         <h1 className="text-4xl font-bold mb-2">Edyfi</h1>
//       </div>

//       {/* RIGHT LOGIN SECTION */}
//       <div className="flex items-center justify-center bg-gray-100">
//         <form
//           onSubmit={handleSubmit}
//           className="bg-white p-10 rounded-xl shadow-lg w-full max-w-md"
//         >
//           <div className="flex flex-col items-center mb-8">
//             <img
//               src={logo}
//               alt="Logo"
//               className="h-14 w-14 rounded mb-2"
//               loading="lazy"
//               decoding="async"
//             />
//             <h2 className="text-3xl font-bold text-center">Login</h2>
//           </div>

//           <div className="mb-5">
//             <label className="block text-sm font-medium mb-1">Username</label>
//             <input
//               type="text"
//               name="email"
//               autoComplete="email"
//               className="w-full border rounded px-4 py-3 focus:ring-2 focus:ring-blue-500"
//               placeholder="Enter email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           <div className="mb-8 relative">
//             <label className="block text-sm font-medium mb-1">Password</label>

//             <input
//               type={showPassword ? "text" : "password"}
//               autoComplete="current-password"
//               className="w-full border rounded px-4 py-3 pr-12 focus:ring-2 focus:ring-blue-500"
//               placeholder="Enter password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />

//             {/* 👁️ Eye Button */}
//             <button
//               type="button"
//               onClick={() => setShowPassword((prev) => !prev)}
//               className="absolute right-3 top-9.5 text-gray-500 hover:text-gray-700"
//             >
//               {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//             </button>
//           </div>

//           <Link to="/signup" className="text-blue-600 hover:underline text-sm">
//             Don’t have an account? Sign up
//           </Link>
//           <Link
//             to="/forgot-password"
//             className="text-blue-600 hover:underline text-sm block mb-4"
//           >
//             Forgot password?
//           </Link>

//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-3 rounded-lg text-lg transition
//     ${
//       loading
//         ? "bg-blue-400 cursor-not-allowed"
//         : "bg-blue-600 hover:bg-blue-700 text-white"
//     }
//   `}
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// // }
// import AuthContainer from "../../../components/AuthContainer";
// import { Link } from "react-router-dom";

// export default function Login() {
//   return (
//     <AuthContainer title="Login">
//       {/* Email */}
//       <input
//         type="email"
//         placeholder="Enter email"
//         className="
//           w-full border border-gray-300 rounded-lg
//           px-4 py-3 mb-5
//           focus:outline-none focus:ring-2 focus:ring-blue-500
//         "
//       />

//       {/* Password */}
//       <input
//         type="password"
//         placeholder="Enter password"
//         className="
//           w-full border border-gray-300 rounded-lg
//           px-4 py-3 mb-3
//           focus:outline-none focus:ring-2 focus:ring-blue-500
//         "
//       />

//       {/* Forgot password */}
//       <Link
//         to="/forgot-password"
//         className="text-sm text-blue-600 hover:underline block"
//       >
//         Forgot password?
//       </Link>

//       {/* Login button */}
//       <button
//         className="
//           w-full mt-6 py-3 rounded-lg text-lg font-medium
//           bg-blue-600 text-white
//           hover:bg-blue-700
//           transition
//         "
//       >
//         Login
//       </button>
//     </AuthContainer>
//   );
// }
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../../Store/authRedux/authSlice";

import AuthFormUI from "../../../components/Auth/AuthFormUI";
import { loginServer } from "../../../apis/auth/LoginApis";
import { getRoleFromToken } from "../../../utils/auth";
import { store } from "../../../Store";
// import { loginServer } from "../../../apis/auth/LoginApis";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    // if (!email || !password) {
    //   toast.error("Email and password are required");
    //   return;
    // }

    // try {
    //   setLoading(true);

    //   // 🔹 API call (use later)
    //   // const response = await loginServer({ email, password });

    //   // 🔹 Temporary frontend login
    //   let role = null;

    //   if (email === "admin" && password === "atlas123") {
    //     role = "Admin";
    //   } else if (email === "user" && password === "atlas123") {
    //     role = "User";
    //   }

    //   if (!role) {
    //     toast.error("Invalid email or password");
    //     return;
    //   }

    //   toast.success("Login successful");

    //   localStorage.setItem("isLoggedIn", "true");
    //   localStorage.setItem("role", role);

    //   navigate("/dashboard", { replace: true });
    // } catch (error) {
    //   console.error(error);
    //   toast.error("Login failed");
    // } finally {
    //   setLoading(false);
    // }
    setLoading(true);
    async function authenticate() {
      try {
        const response = await loginServer({ email, password });
        console.log(response, "response");
        if (response && response.data && response.data.token) {
          const token = response.data.token;
          const role = getRoleFromToken(token);

          dispatch(
            loginSuccess({
              token,
              role,
            })
          );
          console.log("AFTER DISPATCH", store.getState().auth);
          toast.success(`Welcome ${role} ✅`);
          setTimeout(() => {
            navigate("/dashboard");
          }, 500);
          setLoading(false);
        }
      } catch (error) {
        console.error("Login error:", error);
        return null;
      }
    }
    authenticate();
  };
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (loading) return;

  //   if (!email || !password) {
  //     toast.error("Email and password are required");
  //     return;
  //   }

  //   try {
  //     setLoading(true);

  //     const response = await loginServer({ email, password });

  //     if (!response?.data?.token) {
  //       toast.error("Invalid login response");
  //       return;
  //     }
  //     console.log(response, "response");
  //     const token = response.data.token;

  //     // ✅ save token
  //     localStorage.setItem("token", token);

  //     const role = getRoleFromToken(token);
  //     localStorage.setItem("role", role); // 🔥 STORE ROLE
  //     toast.success(`Welcome ${role} ✅`);

  //     navigate("/dashboard", { replace: true });
  //   } catch (error) {
  //     toast.error(
  //       error?.response?.data?.message || "Invalid email or password"
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleSubmit = async (e) => {
  //   const { toast } = await import("react-toastify");
  //   e.preventDefault();

  //   if (loading) return;

  //   if (!email || !password) {
  //     toast.error("Email and password are required");
  //     return;
  //   }
  //   console.log(email, password, "dddddddddddd");
  //   setLoading(true);

  //   try {
  //     // 🔸 TEMP FRONTEND LOGIN (replace with API later)
  //     let role = null;

  //     if (email === "admin@gmail.com" && password === "atlas123") {
  //       role = "Admin";
  //     } else if (email === "user@gmail.com" && password === "atlas123") {
  //       role = "User";
  //     }

  //     if (!role) {
  //       toast.error("Invalid email or password");
  //       return;
  //     }

  //     toast.success(`Welcome ${role} ✅`);

  //     localStorage.setItem("isLoggedIn", "true");
  //     localStorage.setItem("role", role);

  //     setTimeout(() => {
  //       navigate("/dashboard", { replace: true });
  //     }, 400);
  //   } catch (error) {
  //     console.error(error);
  //     toast.error("Login failed");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    // <AuthContainer title="Login">
    //   <form onSubmit={handleSubmit}>
    //     {/* Email */}
    //     <input
    //       type="email"
    //       placeholder="Enter email"
    //       value={email}
    //       onChange={(e) => setEmail(e.target.value)}
    //       disabled={loading}
    //       className="
    //         w-full border border-gray-300 rounded-lg
    //         px-4 py-3 mb-5
    //         focus:outline-none focus:ring-2 focus:ring-blue-500
    //         disabled:bg-gray-100
    //       "
    //     />

    //     {/* Password */}
    //     <input
    //       type="password"
    //       placeholder="Enter password"
    //       value={password}
    //       onChange={(e) => setPassword(e.target.value)}
    //       disabled={loading}
    //       className="
    //         w-full border border-gray-300 rounded-lg
    //         px-4 py-3 mb-3
    //         focus:outline-none focus:ring-2 focus:ring-blue-500
    //         disabled:bg-gray-100
    //       "
    //     />

    //     {/* Forgot password */}
    //     <Link
    //       to="/forgot-password"
    //       className="block text-sm text-blue-600 hover:underline"
    //     >
    //       Forgot password?
    //     </Link>

    //     {/* Login button */}
    //     <button
    //       type="submit"
    //       disabled={loading}
    //       className={`
    //         w-full mt-6 py-3 rounded-lg text-lg font-medium
    //         text-white transition
    //         ${
    //           loading
    //             ? "bg-blue-400 cursor-not-allowed"
    //             : "bg-blue-600 hover:bg-blue-700"
    //         }
    //       `}
    //     >
    //       {loading ? "Logging in..." : "Login"}
    //     </button>
    //   </form>
    // </AuthContainer>
    <AuthFormUI
      title="Login"
      loading={loading}
      onSubmit={handleSubmit}
      buttonText="Login"
      loadingText="Logging in..."
      inputs={[
        {
          type: "email",
          placeholder: "Enter email",
          value: email,
          onChange: (e) => setEmail(e.target.value),
        },
        {
          type: "password",
          placeholder: "Enter password",
          value: password,
          onChange: (e) => setPassword(e.target.value),
        },
      ]}
      footerLink={{
        text: "Forgot password?",
        to: "/forgot-password",
      }}
    />
  );
}
