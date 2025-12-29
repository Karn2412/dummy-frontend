import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* LEFT IMAGE */}
      <div
        className="hidden md:block relative"
        style={{
          backgroundImage:
            "url('https://gracegoldstudio.com.au/wp-content/uploads/2021/05/Depositphotos_14839545_s-2019.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />

        {/* Yellow glow */}
        <div className="absolute bottom-28 right-24 w-44 h-44 bg-yellow-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-14 right-40 w-32 h-32 bg-yellow-400/20 rounded-full blur-3xl" />
      </div>

      {/* RIGHT FORM */}
      <div className="flex items-center justify-center px-6 sm:px-10 md:px-16 bg-white">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>

    </div>
  );
};

export default AuthLayout;

