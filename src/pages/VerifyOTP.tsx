import { useRef, useState } from "react";
import { verifyOtp } from "../services/authService";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "../components/AuthLayout";

const VerifyOTP = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const email = state?.email;

  const [otp, setOtp] = useState(Array(6).fill(""));
  const inputsRef = useRef<HTMLInputElement[]>([]);

  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleVerify = async () => {
    try {
      const data = await verifyOtp(email, otp.join(""));
      toast.success("OTP verified successfully");

      if (data.nextStep === "reset-password") {
        navigate("/change-password", { state: { email } });
      } else {
        navigate("/signin");
      }
    } catch {
      toast.error("Invalid or expired OTP");
    }
  };

  return (
    <AuthLayout >
      
      {/* Back Arrow */}
      <button
        onClick={() => navigate(-1)}
        className="text-xl mb-8"
      >
        ←
      </button>

      {/* Logo */}
      <img
        src="src/images/Mask group.png"
        className="h-12 mx-auto mb-8"
        alt="Go n Glow"
      />

      {/* Title */}
      <h1 className="text-3xl font-semibold text-center mb-2">
        Enter OTP
      </h1>

      <p className="text-center text-gray-500 text-sm mb-10">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit
      </p>

      {/* OTP Inputs */}
      <div className="flex justify-center gap-4 mb-10">
        {otp.map((_, i) => (
          <input
            key={i}
            ref={(el) => {
              if (el) inputsRef.current[i] = el;
            }}
            maxLength={1}
            onChange={(e) => handleChange(e.target.value, i)}
            className="
              w-14 h-14 
              border border-gray-300 
              rounded-lg 
              text-center 
              text-xl 
              font-medium
              focus:outline-none
              focus:border-yellow-400
              focus:ring-2
              focus:ring-yellow-400/40
            "
          />
        ))}
      </div>

      {/* Confirm Button */}
      <button
        onClick={handleVerify}
        className="mx-auto block bg-yellow-400 px-10 py-3 rounded-full font-medium"
      >
        Confirm
      </button>

    </AuthLayout>
  );
};

export default VerifyOTP;
