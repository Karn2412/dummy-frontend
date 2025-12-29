import AuthLayout from "../components/AuthLayout";
import { useState } from "react";
import { signup } from "../services/authService";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SignUp = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await signup(form);
      toast.success("OTP sent to email");
      navigate("/verify-otp", { state: { email: form.email } });
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <AuthLayout>

      {/* Back arrow */}
      <button
        onClick={() => navigate(-1)}
        className="text-xl"
      >
        ←
      </button>

      {/* Logo */}
      <img
        src="/src/images/Mask group.png"
        className="h-10 mx-auto mb-8"
        alt="Go n Glow"
      />

      <h1 className="text-3xl font-semibold text-center mb-2">
        Sign up
      </h1>

      <p className="text-center text-gray-500 text-sm mb-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit
      </p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          name="firstName"
          className="auth-input"
          placeholder="First Name"
          onChange={handleChange}
        />

        <input
          name="lastName"
          className="auth-input"
          placeholder="Last Name"
          onChange={handleChange}
        />

        <input
          name="email"
          className="auth-input"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          className="auth-input"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          name="confirmPassword"
          type="password"
          className="auth-input"
          placeholder="Confirm Password"
          onChange={handleChange}
        />

        {/* CTA */}
        <button
          type="submit"
          className="w-full mt-4 bg-yellow-400 py-3 rounded-full font-medium"
        >
          Sign up
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-5">
        Already have an account?
      </p>

      {/* Divider */}
      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-px bg-gray-300" />
        <span className="text-xs text-gray-400">or</span>
        <div className="flex-1 h-px bg-gray-300" />
      </div>

      {/* Social icons */}
      <div className="flex justify-center gap-8">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJg75LWB1zIJt1VTZO7O68yKciaDSkk3KMdw&s" className="h-10 cursor-pointer" />
        <img src="https://cdn-icons-png.flaticon.com/512/0/747.png" className="h-10 cursor-pointer" />
        <img src="https://cdn-icons-png.flaticon.com/512/6033/6033716.png" className="h-10 cursor-pointer" />
      </div>

      <p className="text-center text-yellow-500 text-sm mt-8 cursor-pointer">
        Continue Guest User &gt;&gt;
      </p>

    </AuthLayout>
  );
};

export default SignUp;
