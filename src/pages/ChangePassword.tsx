import AuthLayout from "../components/AuthLayout";

import { useState } from "react";
import { resetPassword } from "../services/authService";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast/headless";

const ChangePassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleReset = async () => {
    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }

    try {
      await resetPassword(email, password);
      navigate("/signin");
      toast.success("Password updated successfully");
    } catch {
      alert("Password reset failed");
      toast.error("Password reset failed");
    }
  };

  return (
    <AuthLayout >
      <button className="mb-6 text-xl">←</button>

      <img src="src/images/Mask group.png" className="h-12 mx-auto mb-6" />

      <h1 className="text-3xl font-bold text-center mb-2">
        Change Password
      </h1>
      <p className="text-center text-gray-500 mb-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit
      </p>

      <input
        className="auth-input mb-4"
        type="password"
        placeholder="Enter New Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        className="auth-input mb-6"
        type="password"
        placeholder="Re-enter Password"
        onChange={(e) => setConfirm(e.target.value)}
      />

      <button className="mx-auto block bg-yellow-400 px-10 py-3 rounded-full font-medium" onClick={handleReset}>
        Confirm
      </button>
    </AuthLayout>
  );
};

export default ChangePassword;
