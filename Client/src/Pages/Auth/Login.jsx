import React, { useContext, useState } from "react";
import AuthLayout from "../../Components/layouts/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../Components/Inputs/Input";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../Context/userContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    setError("");

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });
      const { token, user } = response.data;
      if (token) {
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      setError(
        error.response?.data?.message || "Something went wrong. Please try again."
      );
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md mx-auto bg-[#F4EEFF] p-8 rounded-2xl shadow-md hover:shadow-lg flex flex-col gap-6 border border-[#A6B1E1] transition-transform duration-300 hover:scale-[1.015]">

        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-[#424874]">Welcome Back 👋</h2>
          <p className="text-sm text-[#424874]/70">
            Log in to your account and track your finances smartly.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5 mt-4">
          <Input
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label="Email Address"
            placeholder="vansh@example.com"
            type="text"
          />
          <Input
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            label="Password"
            placeholder="Min 8 characters"
            type="password"
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full py-2 bg-[#856fe7] text-white rounded-lg font-semibold hover:bg-[#9381e7] transition-all duration-200"
          >
            Login
          </button>

          <p className="text-sm text-[#424874] text-center">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-[#3755d9] font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
