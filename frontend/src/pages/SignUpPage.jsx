import React, { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, User, Lock } from "lucide-react";
import ChatLogo from "../components/ChatLogo";
import toast, { Toaster } from "react-hot-toast";

// Import avatar images
import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";
import img4 from "../assets/images/img4.jpg";

export const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    fullname: "",
    email: "",
    password: "",
  });
  const { signup, isSigningUp } = useAuthStore();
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
      fullname: "",
      email: "",
      password: "",
    };

    if (!formData.fullname.trim()) {
      newErrors.fullname = "Full name is required";
      valid = false;
    } else if (formData.fullname.trim().length < 3) {
      newErrors.fullName = "Full name must be at least 3 characters";
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
      valid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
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
    const success = await signup(formData);
    if (success) {
      navigate("/"); // Only navigate if signup was successful
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-base-200 to-base-300 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl flex flex-col lg:flex-row rounded-2xl overflow-hidden shadow-2xl bg-base-100">
          {/* Left side - Form */}
          <div className="w-full lg:w-1/2 p-8 sm:p-12">
            <div className="flex justify-center mb-8">
              <ChatLogo className="h-12 w-auto" />
            </div>

            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold">Create Your Account</h2>
              <p className="text-sm opacity-70 mt-2">
                Join our community today
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Username</span>
                </label>
                <label className="input input-bordered flex items-center gap-3 w-full">
                  <User className="w-4 h-4 opacity-70" />
                  <input
                    type="text"
                    name="fullname"
                    className="grow"
                    placeholder="Vishwa"
                    value={formData.fullname}
                    onChange={handleChange}
                  />
                </label>
                {errors.fullname && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.fullname}
                    </span>
                  </label>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <label className="input input-bordered flex items-center gap-3 w-full">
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
                <label className="input input-bordered flex items-center gap-3 w-full">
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
                    className="btn btn-ghost btn-xs"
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

              <div className="form-control mt-8">
                <button
                  type="submit"
                  className={`btn btn-primary w-full ${
                    isSigningUp ? "loading" : ""
                  }`}
                  disabled={isSigningUp}
                >
                  {isSigningUp ? "" : "Create Account"}
                </button>
              </div>
            </form>

            <div className="text-center mt-6">
              <p className="text-sm">
                Already have an account?{" "}
                <Link to="/login" className="link link-primary">
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          {/* Right side - Chat Demo */}
          <div className="hidden lg:block lg:w-1/2 bg-gradient-to-br from-primary to-secondary p-12">
            <div className="h-full flex flex-col">
              <div className="flex-1 flex flex-col justify-center">
                <div className="space-y-4">
                  <div className="chat chat-start">
                    <div className="chat-bubble bg-primary-content text-primary">
                      Hey there! 👋
                    </div>
                  </div>
                  <div className="chat chat-end">
                    <div className="chat-bubble bg-base-100">
                      Hi! Ready to join us?
                    </div>
                  </div>
                  <div className="chat chat-start">
                    <div className="chat-bubble bg-primary-content text-primary">
                      Just creating my account now!
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-center space-x-4">
                  {[img1, img2, img3, img4].map((img, index) => (
                    <div key={index} className="avatar">
                      <div className="w-12 rounded-full ring-2 ring-primary ring-offset-base-100 ring-offset-2">
                        <img src={img} alt={`User ${index + 1}`} />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-center mt-4 text-primary-content opacity-80">
                  Join 10,000+ happy users
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
