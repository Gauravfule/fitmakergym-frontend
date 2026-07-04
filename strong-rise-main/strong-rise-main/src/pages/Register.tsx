import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Dumbbell, User, Mail, Phone, Lock, Eye, EyeOff } from "lucide-react";
import axios from "axios";

export default function Register() {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

   const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formData = new FormData();

          formData.append("name", name);
          formData.append("email", email);
          formData.append("phoneNo", phoneNo);
          formData.append("password", password);
          formData.append("confirmPassword", confirmPassword);

          if (imageFile) {
            formData.append("image", imageFile);
          }

          const response = await axios.post(
            "http://localhost:8081/api/auth/register",
            formData
          );

          alert(response.data.message);
          navigate("/login");

    } catch (error: any) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gym-bg flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Join Our <span className="text-gym-red">Fitness Community</span>
          </h2>
          <p className="text-gym-muted mb-8 text-sm leading-relaxed">
            Sign Up Now To Unlock Exclusive Access To Personalized Workout Plans, Expert Coaching, And A Supportive
            Community That Will Help You Achieve Your Fitness Goals.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: "Personalized", accent: "Workout Plans", desc: "Customized routines that match your fitness level and goals." },
              { title: "Expert", accent: "Coaching", desc: "Work with certified trainers who will guide you every step of the way." },
              { title: "Community", accent: "Support", desc: "Join a vibrant community of fitness enthusiasts." },
              { title: "Exclusive", accent: "Resources", desc: "Access premium content including video tutorials and nutrition guides." },
            ].map((f) => (
              <div key={f.accent} className="bg-gym-card border border-gym-red/20 rounded-xl p-4">
                <h4 className="text-white font-semibold text-sm mb-2">
                  {f.title} <span className="text-gym-red">{f.accent}</span>
                </h4>
                <p className="text-gym-muted text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right - Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gym-card border border-gym-red/30 rounded-2xl p-8 shadow-red-glow-sm"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-9 h-9 bg-gym-red rounded-lg flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
          </div>

          <div className="flex gap-4 mb-6 border-b border-gym-red/20 pb-4">
            <button className="text-gym-red font-bold text-lg border-b-2 border-gym-red pb-1">Sign Up</button>
            <Link to="/login" className="text-gym-muted text-lg hover:text-white transition-colors pb-1">Login</Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* NAME */}
            <div>
              <label className="text-gym-muted text-sm mb-1.5 block">Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gym-muted" />
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  className="w-full bg-red-950/30 border border-gym-red/40 rounded-xl pl-10 pr-4 py-3 text-white text-sm"
                  required
                  value={name}                       // 🔹 ADDED
                  onChange={(e) => setName(e.target.value)} // 🔹 ADDED
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-gym-muted text-sm mb-1.5 block">E-Mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gym-muted" />
                <input
                  type="email"
                  placeholder="Enter Your E-Mail"
                  className="w-full bg-red-950/30 border border-gym-red/40 rounded-xl pl-10 pr-4 py-3 text-white text-sm"
                  required
                  value={email}                       // 🔹 ADDED
                  onChange={(e) => setEmail(e.target.value)} // 🔹 ADDED
                />
              </div>
            </div>

            {/* PHONE */}
            <div>
              <label className="text-gym-muted text-sm mb-1.5 block">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gym-muted" />
                <input
                  type="tel"
                  placeholder="Enter Your Phone"
                  className="w-full bg-red-950/30 border border-gym-red/40 rounded-xl pl-10 pr-4 py-3 text-white text-sm"
                  required
                  value={phoneNo}                       // 🔹 ADDED
                  onChange={(e) => setPhoneNo(e.target.value)} // 🔹 ADDED
                />
              </div>
            </div>

            {/* PROFILE IMAGE */}
            <div>
              <label className="text-gym-muted text-sm mb-1.5 block">Profile</label>
              <div className="relative">
              <input
                type="file"
                accept="image/*"
                className="w-full bg-red-950/30 border border-gym-red/40 rounded-xl pl-10 pr-4 py-3 text-white text-sm"
                onChange={(e) =>
                  setImageFile(
                    e.target.files ? e.target.files[0] : null
                  )
                }
              />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-gym-muted text-sm mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gym-muted" />
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Enter Password"
                  className="w-full bg-red-950/30 border border-gym-red/40 rounded-xl pl-10 pr-10 py-3 text-white text-sm"
                  required
                  value={password}                       // 🔹 ADDED
                  onChange={(e) => setPassword(e.target.value)} // 🔹 ADDED
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gym-muted"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="text-gym-muted text-sm mb-1.5 block">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gym-muted" />
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="w-full bg-red-950/30 border border-gym-red/40 rounded-xl pl-10 pr-10 py-3 text-white text-sm"
                  required
                  value={confirmPassword}  // 🔹 ADDED
                  onChange={(e) => setConfirmPassword(e.target.value)} // 🔹 ADDED
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gym-muted"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 bg-gym-red text-white font-bold rounded-xl text-sm mt-2"
            >
              Sign Up
            </motion.button>

          </form>
        </motion.div>
      </div>
    </div>
  );
}
