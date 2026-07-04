import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Dumbbell, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { loginUser } from "../services/authService";

export default function Login() {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await loginUser({
        email,
        password,
      });

      // ✅ Save user data in localStorage
      localStorage.setItem("isLoggedIn", "true");
      
      localStorage.setItem("role", response.data.role);
      localStorage.setItem("name", response.data.name);
      localStorage.setItem("email", response.data.email);
      localStorage.setItem("phone", response.data.phone);

      // Optional profile image
      localStorage.setItem(
        "profileImage",
        response.data.profileImage ||
          "https://i.pravatar.cc/150?img=12"
      );

      alert(response.data.message || "Login Successful");

      // ✅ Redirect based on role
      if (response.data.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/");
      }

      // ✅ Refresh navbar after login
      window.location.reload();

    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gym-bg flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 bg-gym-red rounded-lg flex items-center justify-center shadow-red-glow">
            <Dumbbell className="w-6 h-6 text-white" />
          </div>
          <span className="text-white font-bold text-2xl">
            Fit<span className="text-gym-red">Maker</span>
          </span>
        </div>

        <div className="bg-gym-card border border-gym-red/30 rounded-2xl p-8 shadow-red-glow-sm">
          <h2 className="text-white font-bold text-2xl mb-2 text-center">
            Welcome Back
          </h2>

          <p className="text-gym-muted text-sm text-center mb-8">
            Sign in to your account to continue
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-gym-muted text-sm mb-2 block">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gym-muted" />

                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="w-full bg-gym-secondary border border-gym-red/30 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gym-muted text-sm focus:outline-none focus:border-gym-red focus:shadow-red-glow-sm transition-all"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-gym-muted text-sm mb-2 block">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gym-muted" />

                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Enter Your Password"
                  className="w-full bg-gym-secondary border border-gym-red/30 rounded-xl pl-10 pr-10 py-3 text-white placeholder-gym-muted text-sm focus:outline-none focus:border-gym-red focus:shadow-red-glow-sm transition-all"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gym-muted hover:text-white"
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gym-muted cursor-pointer">
                <input type="checkbox" className="accent-gym-red" />
                Remember me
              </label>

              <button
                type="button"
                className="text-gym-red hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 bg-gym-red text-white font-bold rounded-xl hover:bg-gym-red-hover hover:shadow-red-glow transition-all text-sm"
            >
              Login
            </motion.button>
          </form>

          <p className="text-center text-gym-muted text-sm mt-6">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-gym-red hover:underline font-semibold"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}