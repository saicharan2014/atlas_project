// import { useState } from "react";
// import { useSearchParams, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// import { resetPasswordServer } from "../../../apis/auth/ResetPasswordApis";

// export default function ResetPassword() {
//   const [params] = useSearchParams();
//   const token = params.get("token");

//   const [password, setPassword] = useState("");
//   const [confirm, setConfirm] = useState("");
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!token) {
//       return toast.error("Invalid or missing reset token");
//     }

//     if (password !== confirm) {
//       return toast.error("Passwords do not match");
//     }

//     if (password.length < 6) {
//       return toast.error("Password must be at least 6 characters");
//     }

//     try {
//       setLoading(true);

//       const response = await resetPasswordServer(token, {
//         password,
//       });

//       if (response?.status === 200) {
//         toast.success("Password reset successful ✅");
//         navigate("/", { replace: true });
//       } else {
//         toast.error(response?.data?.message || "Invalid or expired reset link");
//       }
//     } catch (error) {
//       toast.error("Server error");
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };
//   console.log(token, "token");
//   return (
//     <div className="h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-xl shadow w-96"
//       >
//         <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>

//         <input
//           type="password"
//           placeholder="New password"
//           className="w-full border p-3 mb-4 rounded focus:ring-2 focus:ring-blue-500"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Confirm password"
//           className="w-full border p-3 mb-6 rounded focus:ring-2 focus:ring-blue-500"
//           value={confirm}
//           onChange={(e) => setConfirm(e.target.value)}
//           required
//         />

//         <button
//           disabled={loading}
//           className={`w-full py-3 rounded-lg text-white transition ${
//             loading
//               ? "bg-blue-400 cursor-not-allowed"
//               : "bg-blue-600 hover:bg-blue-700"
//           }`}
//         >
//           {loading ? "Resetting..." : "Reset Password"}
//         </button>
//       </form>
//     </div>
//   );
// }
import AuthContainer from "../../../components/Auth/AuthContainer";

export default function ResetPassword() {
  return (
    <AuthContainer title="Create New Password">
      {/* New password */}
      <input
        type="password"
        placeholder="New password"
        className="
          w-full border border-gray-300 rounded-lg
          px-4 py-3 mb-5
          focus:outline-none focus:ring-2 focus:ring-blue-500
        "
      />

      {/* Confirm password */}
      <input
        type="password"
        placeholder="Confirm password"
        className="
          w-full border border-gray-300 rounded-lg
          px-4 py-3 mb-3
          focus:outline-none focus:ring-2 focus:ring-blue-500
        "
      />

      {/* Submit button */}
      <button
        className="
          w-full mt-6 py-3 rounded-lg
          text-lg font-medium
          bg-blue-600 text-white
          hover:bg-blue-700
          transition
        "
      >
        Update Password
      </button>
    </AuthContainer>
  );
}
