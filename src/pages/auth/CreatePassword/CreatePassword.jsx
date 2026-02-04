import { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

import AuthContainer from "../../../components/Auth/AuthContainer";
import { createPasswordServer } from "../../../apis/auth/CreatePasswordApis";
import AuthFormUI from "../../../components/Auth/AuthFormUI";

export default function CreatePassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      toast.error("Invalid or missing reset token");
      return;
    }

    if (!password || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await createPasswordServer(token, {
        password,
      });

      if (response?.status === 200 || response?.status === 201) {
        toast.success(
          response?.data?.message || "Password created successfully"
        );

        // redirect to login
        setTimeout(() => {
          navigate("/", { replace: true });
        }, 1500);
      } else {
        toast.error(response?.data?.message || "Password creation failed");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    // <AuthContainer title="Create Password">
    //   <form onSubmit={handleSubmit}>
    //     {/* New password */}
    //     <input
    //       type="password"
    //       placeholder="Create password"
    //       value={password}
    //       onChange={(e) => setPassword(e.target.value)}
    //       disabled={loading}
    //       className="
    //         w-full border border-gray-300 rounded-lg
    //         px-4 py-3 mb-5
    //         focus:outline-none focus:ring-2 focus:ring-blue-500
    //         disabled:bg-gray-100
    //       "
    //     />

    //     {/* Confirm password */}
    //     <input
    //       type="password"
    //       placeholder="Confirm password"
    //       value={confirmPassword}
    //       onChange={(e) => setConfirmPassword(e.target.value)}
    //       disabled={loading}
    //       className="
    //         w-full border border-gray-300 rounded-lg
    //         px-4 py-3 mb-3
    //         focus:outline-none focus:ring-2 focus:ring-blue-500
    //         disabled:bg-gray-100
    //       "
    //     />

    //     {/* Submit */}
    //     <button
    //       type="submit"
    //       disabled={loading}
    //       className={`
    //         w-full mt-6 py-3 rounded-lg
    //         text-lg font-medium text-white transition
    //         ${
    //           loading
    //             ? "bg-blue-400 cursor-not-allowed"
    //             : "bg-blue-600 hover:bg-blue-700"
    //         }
    //       `}
    //     >
    //       {loading ? "Creating..." : "Create Password"}
    //     </button>
    //     <Link
    //       to="/"
    //       className="
    //       block mt-6 text-center
    //       text-sm text-blue-600 hover:underline
    //     "
    //     >
    //       Back to login
    //     </Link>
    //   </form>
    // </AuthContainer>
    <AuthFormUI
      title="Create Password"
      loading={loading}
      onSubmit={handleSubmit}
      buttonText="Create Password"
      loadingText="Creating..."
      inputs={[
        {
          type: "password",
          placeholder: "Create password",
          value: password,
          onChange: (e) => setPassword(e.target.value),
        },
        {
          type: "password",
          placeholder: "Confirm password",
          value: confirmPassword,
          onChange: (e) => setConfirmPassword(e.target.value),
        },
      ]}
      bottomLink={{
        text: "Back to login",
        to: "/",
      }}
    />
  );
}
