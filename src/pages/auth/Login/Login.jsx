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
            }),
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

  return (
    <div className="login-form h-100 d-flex justify-content-center align-items-center">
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
            id: "email",
            name: "email",
            onChange: (e) => setEmail(e.target.value),
          },
          {
            type: "password",
            placeholder: "Enter password",
            value: password,
            id: "password",
            name: "password",
            onChange: (e) => setPassword(e.target.value),
          },
        ]}
        footerLink={{
          text: "Forgot password?",
          to: "/forgot-password",
        }}
      />
    </div>
  );
}
