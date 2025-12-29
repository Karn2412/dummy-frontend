import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { useState } from "react";
import { loginUser } from "../services/authService";
import { toast } from "react-hot-toast/headless";

const SignIn = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
    const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await loginUser(email, password);
      toast.success("Login successful");
      navigate("/"); // 🔥 HOME PAGE
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };
  console.log(handleLogin);
  
  return (
    <AuthLayout>

      <button className=" text-xl">←</button>

      <img src="src/images/Mask group.png" className="h-12 mx-auto mb-6" />

      <h1 className="text-3xl font-bold text-center mb-2">Sign in</h1>
      <p className="text-center text-gray-500 mb-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit
      </p>

      <form className="space-y-4">
        <input className="auth-input" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input className="auth-input" placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />

        <button className="w-full mt-4 bg-yellow-400 py-3 rounded-full font-medium" onClick={()=>navigate('/')}>
          Sign in
        </button>
      </form>

      <div className="flex justify-between text-sm mt-4">
        <span className="text-gray-500 cursor-pointer" onClick={() => navigate("/forgot-password")}>Forget Password?</span>
        <span className="text-gray-500 cursor-pointer" onClick={()=>navigate('/signup')}>Don’t have an account?</span>
      </div>

      <div className="flex items-center gap-4 my-6">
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

export default SignIn;
