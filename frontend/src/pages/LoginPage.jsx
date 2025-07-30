import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import ChatLogo from "../components/ChatLogo";

export const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });
  const { login, isLoggingIn } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      email: "",
      password: "",
    };

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    toast.dismiss(); // Clear any existing toasts

    if (!validateForm()) {
      toast.error("Please fix the form errors");
      return;
    }
    const success = await login(formData);
    if (success) {
      navigate("/"); // Only navigate if signup was successful
    }
  };

  return (
    <>
      <div
        className="min-h-screen bg-gradient-to-br from-base-200 to-base-300 flex items-center justify-center p-4"
      >
        <div className="w-full max-w-md bg-base-100 rounded-box shadow-xl p-8">
          <div className="flex justify-center mb-8">
            <ChatLogo className="h-12 w-auto" />
          </div>

          <h2 className="text-2xl font-bold text-center mb-2">Welcome Back</h2>
          <p className="text-sm text-center text-base-content/70 mb-6">
            Sign in to your account
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <label className="input input-bordered flex items-center gap-2 w-full">
                <Mail className="w-4 h-4 opacity-70" />
                <input
                  type="email"
                  name="email"
                  className="grow"
                  placeholder="vishwa@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </label>
              {errors.email && (
                <label className="label">
                  <span className="label-text-alt text-error">
                    {errors.email}
                  </span>
                </label>
              )}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <label className="input input-bordered flex items-center gap-2 w-full">
                <Lock className="w-4 h-4 opacity-70" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="grow"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </label>
              {errors.password && (
                <label className="label">
                  <span className="label-text-alt text-error">
                    {errors.password}
                  </span>
                </label>
              )}
            </div>

            <div className="flex items-center justify-between mt-2">
              <div className="form-control">
                <label className="label cursor-pointer gap-2">
                  <input type="checkbox" className="checkbox checkbox-sm" />
                  <span className="label-text">Remember me</span>
                </label>
              </div>
              
            </div>

            <button
              type="submit"
              className={`btn btn-primary w-full mt-6 ${
                isLoggingIn ? "loading" : ""
              }`}
              disabled={isLoggingIn}
            >
              {isLoggingIn ? "" : "Sign in"}
            </button>
          </form>

          <div className="divider my-6">OR</div>

          <div className="text-center">
            <p className="text-sm">
              Don't have an account?{" "}
              <Link to="/signup" className="link link-primary font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
