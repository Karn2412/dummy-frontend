import api from "./api";

// SIGN UP → SEND OTP
export const signup = (data: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}) => {
  return api.post("/auth/signup", data);
};
export const loginUser = async (email: string, password: string) => {
  const res = await api.post("/auth/login", { email, password });

  localStorage.setItem("token", res.data.token);
  localStorage.setItem("user", JSON.stringify(res.data.user));

  return res.data;
};

// VERIFY OTP (signup & forgot)
export const verifyOtp = async (email: string, otp: string) => {
  const res = await api.post("/auth/verify-otp", { email, otp });
  return res.data; // 🔥 return backend data
};

// FORGOT PASSWORD → SEND OTP
export const forgotPassword = (email: string) => {
  return api.post("/auth/forgot-password", { email });
};

// RESET PASSWORD
export const resetPassword = (
  email: string,
  password: string
) => {
  return api.post("/auth/reset-password", {
    email,
    password,
  });
};
