import { Link } from "react-router-dom";
import AuthContainer from "./AuthContainer";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
export default function AuthFormUI({
  title,
  inputs = [],
  onSubmit,
  loading = false,
  buttonText,
  loadingText,
  footerLink,
  bottomLink,
}) {
  const [showPassword, setShowPassword] = useState({});

  const togglePassword = (name) => {
    setShowPassword((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <AuthContainer title={title}>
      <form onSubmit={onSubmit}>
        {/* Inputs */}
        {inputs.map((input, index) => {
          const isPassword = input.type === "password";

          return (
            <div key={index} className="relative mb-3">
              <input
                type={
                  isPassword && showPassword[input.name] ? "text" : input.type
                }
                placeholder={input.placeholder}
                value={input.value}
                onChange={input.onChange}
                disabled={loading}
                id={input.id}
                name={input.name}
                className="border border-black p-3 w-full rounded-3 pr-10"
              />

              {/* Eye Icon */}
              {isPassword && (
                <span
                  onClick={() => togglePassword(input.name)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-black transition"
                >
                  {showPassword[input.name] ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </span>
              )}
            </div>
          );
        })}
        {/* Optional inline link (forgot password) */}
        {footerLink && (
          <Link
            to={footerLink.to}
            className="block text-sm text-blue-600 hover:underline"
          >
            {footerLink.text}
          </Link>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className={`
            w-full mt-6 py-3 rounded-lg text-lg font-medium
            text-white transition
            ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }
          `}
        >
          {loading ? loadingText : buttonText}
        </button>

        {/* Bottom centered link */}
        {bottomLink && (
          <Link
            to={bottomLink.to}
            className="
              block mt-6 text-center
              text-sm text-blue-600 hover:underline
            "
          >
            {bottomLink.text}
          </Link>
        )}
      </form>
    </AuthContainer>
  );
}
