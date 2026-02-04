import { Link } from "react-router-dom";
import AuthContainer from "./AuthContainer";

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
  return (
    <AuthContainer title={title}>
      <form onSubmit={onSubmit}>
        {/* Inputs */}
        {inputs.map((input, index) => (
          <input
            key={index}
            type={input.type}
            placeholder={input.placeholder}
            value={input.value}
            onChange={input.onChange}
            disabled={loading}
            className="
              w-full border border-gray-300 rounded-lg
              px-4 py-3 mb-5
              focus:outline-none focus:ring-2 focus:ring-blue-500
              disabled:bg-gray-100
            "
          />
        ))}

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
