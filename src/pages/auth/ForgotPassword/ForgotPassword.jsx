// import { useState } from "react";
// import { toast } from "react-toastify";
// import { forgotPasswordServer } from "../../../apis/auth/ForgotPasswordApis";

// export default function ForgotPassword() {
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!email) {
//       toast.error("Email is required");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await forgotPasswordServer({ email });

//       if (response?.status === 201 || response?.status === 200) {
//         toast.success(response.data.message || "Reset link sent to your email");
//       } else {
//         toast.error(response?.data?.message || "Something went wrong");
//       }
//     } catch (error) {
//       toast.error("Server error");
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="h-screen flex justify-center items-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-xl shadow w-96"
//       >
//         <h2 className="text-2xl font-bold mb-6 text-center">Forgot Password</h2>

//         <input
//           type="email"
//           className="w-full border p-3 mb-5 rounded focus:ring-2 focus:ring-blue-500"
//           placeholder="Enter your email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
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
//           {loading ? "Sending..." : "Send Reset Link"}
//         </button>
//       </form>
//     </div>
//   );
// }
// import AuthContainer from "../../../components/AuthContainer";
// import { Link } from "react-router-dom";

// export default function ForgotPassword() {
//   return (
//     <AuthContainer title="Forgot Password">
//       {/* Email */}
//       <input
//         type="email"
//         placeholder="Enter registered email"
//         className="
//           w-full border border-gray-300 rounded-lg
//           px-4 py-3 mb-6
//           focus:outline-none focus:ring-2 focus:ring-blue-500
//         "
//       />

//       {/* Submit */}
//       <button
//         className="
//           w-full py-3 rounded-lg
//           text-lg font-medium
//           bg-blue-600 text-white
//           hover:bg-blue-700
//           transition
//         "
//       >
//         Send Reset Link
//       </button>

//       {/* Back to login */}
//       <Link
//         to="/"
//         className="
//           block mt-6 text-center
//           text-sm text-blue-600 hover:underline
//         "
//       >
//         Back to login
//       </Link>
//     </AuthContainer>
//   );
// }
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import AuthContainer from "../../../components/Auth/AuthContainer";
import { forgotPasswordServer } from "../../../apis/auth/ForgotPasswordApis";
import AuthFormUI from "../../../components/Auth/AuthFormUI";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Email is required");
      return;
    }

    try {
      setLoading(true);

      const response = await forgotPasswordServer({ email });

      if (response?.status === 200 || response?.status === 201) {
        toast.success(
          response?.data?.message || "Reset link sent to your email"
        );
        setEmail("");
      } else {
        toast.error(response?.data?.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    // <AuthContainer title="Forgot Password">
    //   <form onSubmit={handleSubmit}>
    //     {/* Email */}
    //     <input
    //       type="email"
    //       placeholder="Enter registered email"
    //       value={email}
    //       onChange={(e) => setEmail(e.target.value)}
    //       disabled={loading}
    //       className="
    //         w-full border border-gray-300 rounded-lg
    //         px-4 py-3 mb-6
    //         focus:outline-none focus:ring-2 focus:ring-blue-500
    //         disabled:bg-gray-100
    //       "
    //     />

    //     {/* Submit button */}
    //     <button
    //       type="submit"
    //       disabled={loading}
    //       className={`
    //         w-full py-3 rounded-lg text-lg font-medium
    //         text-white transition
    //         ${
    //           loading
    //             ? "bg-blue-400 cursor-not-allowed"
    //             : "bg-blue-600 hover:bg-blue-700"
    //         }
    //       `}
    //     >
    //       {loading ? "Sending..." : "Send Reset Link"}
    //     </button>
    //   </form>

    //   {/* Back to login */}
    //   <Link
    //     to="/"
    //     className="
    //       block mt-6 text-center
    //       text-sm text-blue-600 hover:underline
    //     "
    //   >
    //     Back to login
    //   </Link>
    // </AuthContainer>
    <AuthFormUI
      title="Forgot Password"
      loading={loading}
      onSubmit={handleSubmit}
      buttonText="Send Reset Link"
      loadingText="Sending..."
      inputs={[
        {
          type: "email",
          placeholder: "Enter registered email",
          value: email,
          onChange: (e) => setEmail(e.target.value),
        },
      ]}
      bottomLink={{
        text: "Back to login",
        to: "/",
      }}
    />
  );
}
