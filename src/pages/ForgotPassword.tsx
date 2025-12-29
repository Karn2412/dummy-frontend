import AuthLayout from "../components/AuthLayout";
import { useState } from "react";
import { forgotPassword } from "../services/authService";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    try {
      await forgotPassword(email);
      navigate("/verify-otp", { state: { email } });
    } catch {
      alert("Failed to send OTP");
    }
  };

  return (
    <AuthLayout>
      {/* Back Arrow */}
      <button
        onClick={() => navigate(-1)}
        className="text-xl mb-10"
      >
        ←
      </button>

      {/* Logo */}
      <img
        src="src/images/Mask group.png"
        className="h-12 mx-auto mb-10"
        alt="Go n Glow"
      />

      {/* Heading */}
      <h1 className="text-[28px] font-semibold text-center mb-2">
        Forgot Password
      </h1>

      <p className="text-center text-gray-500 text-sm mb-10">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit
      </p>

      {/* Email Input */}
      <input
        type="email"
        placeholder="Email"
        className="auth-input mb-8"
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* CTA Button (CENTERED & SAME WIDTH AS IMAGE) */}
      <button
        onClick={handleSendOtp}
        className="mx-auto block bg-yellow-400 px-10 py-3 rounded-full font-medium"
      >
        Send OTP
      </button>

      {/* Small text */}
      <p className="text-center text-sm text-gray-500 mt-6">
        Don’t have an account?
      </p>

      {/* Divider */}
      <div className="flex items-center gap-4 my-10">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400">or</span>
        <div className="flex-1 h-px bg-gray-200" />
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

export default ForgotPassword;
