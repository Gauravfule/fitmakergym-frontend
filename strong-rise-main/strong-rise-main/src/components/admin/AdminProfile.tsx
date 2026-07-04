import { useState } from "react";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { Camera, Edit, Lock, Mail, User, Shield } from "lucide-react";
import { updateProfile, changePassword } from "@/services/adminService";

export default function AdminProfile() {

  // 🔹 Toggle edit mode
  const [editing, setEditing] = useState(false);

  // 🔹 Profile form state (connected to backend)
  const [form, setForm] = useState({
    name: "Admin User",
    email: "admin@fitmaker.com",
    role: "Super Admin",
    phone: "+1 234 567 8900",
  });

  // 🔹 Password form state (connected to backend)
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  return (
    <div className="max-w-2xl space-y-5">

      {/* ================= HEADER ================= */}
      <div>
        <h2 className="text-2xl font-bold text-white">Admin Profile</h2>
        <p className="text-gym-muted text-sm">
          Manage your account information
        </p>
      </div>

      {/* ================= PROFILE CARD ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gym-card border border-gym-red/20 rounded-xl p-6"
      >

        {/* -------- Avatar Section -------- */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6 pb-6 border-b border-gym-red/10">
          
          {/* Avatar Circle */}
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-gym-red to-red-900 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-red-glow">
              A
            </div>

            {/* Camera Button (UI Only) */}
            <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-gym-red rounded-full flex items-center justify-center hover:shadow-red-glow transition-all">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Profile Info */}
          <div className="text-center sm:text-left">
            <h3 className="text-white font-bold text-xl">{form.name}</h3>
            <p className="text-gym-muted text-sm">{form.email}</p>
            <div className="flex items-center gap-1 mt-2 justify-center sm:justify-start">
              <Shield className="w-4 h-4 text-gym-red" />
              <span className="text-gym-red text-sm font-semibold">
                {form.role}
              </span>
            </div>
          </div>

          {/* Edit Toggle Button */}
          <button
            onClick={() => setEditing(!editing)}
            className="sm:ml-auto flex items-center gap-2 px-4 py-2 bg-gym-red/10 border border-gym-red/30 text-gym-red rounded-xl hover:bg-gym-red hover:text-white transition-all text-sm"
          >
            <Edit className="w-4 h-4" />
            {editing ? "Cancel" : "Edit Profile"}
          </button>
        </div>

        {/* -------- Profile Form -------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: "Full Name", key: "name", icon: User },
            { label: "Email Address", key: "email", icon: Mail },
            { label: "Phone Number", key: "phone", icon: User },
            { label: "Role", key: "role", icon: Shield },
          ].map((f) => (
            <div key={f.key}>
              <label className="text-gym-muted text-xs mb-1.5 block">
                {f.label}
              </label>

              <div className="relative">
                <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gym-muted" />

                {/* Input connected to state */}
                <input
                  type="text"
                  value={form[f.key as keyof typeof form]}
                  onChange={(e) =>
                    setForm({ ...form, [f.key]: e.target.value })
                  }
                  disabled={!editing}
                  className={`w-full border rounded-xl pl-9 pr-4 py-2.5 text-white text-sm focus:outline-none transition-all ${
                    editing
                      ? "bg-gym-secondary border-gym-red/40 focus:border-gym-red"
                      : "bg-gym-secondary/50 border-gym-red/10 cursor-not-allowed opacity-70"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* -------- Save Profile Button (CONNECTED TO BACKEND) -------- */}
        {editing && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={async () => {
              try {
                // 🔥 API Call to Spring Boot
                await updateProfile(form);

                alert("Profile updated successfully");
                setEditing(false);
              } catch (error: any) {
                alert(error.response?.data || "Update failed");
              }
            }}
            className="mt-5 px-6 py-2.5 bg-gym-red text-white text-sm font-bold rounded-xl hover:bg-gym-red-hover hover:shadow-red-glow transition-all"
          >
            Save Changes
          </motion.button>
        )}
      </motion.div>

      {/* ================= CHANGE PASSWORD CARD ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gym-card border border-gym-red/20 rounded-xl p-6"
      >

        <div className="flex items-center gap-2 mb-5">
          <Lock className="w-5 h-5 text-gym-red" />
          <h3 className="text-white font-semibold">Change Password</h3>
        </div>

        <div className="space-y-4">

          {/* Password Inputs Connected */}
          {[
            { label: "Current Password", key: "currentPassword" },
            { label: "New Password", key: "newPassword" },
            { label: "Confirm New Password", key: "confirmPassword" }
          ].map((field) => (
            <div key={field.key}>
              <label className="text-gym-muted text-xs mb-1.5 block">
                {field.label}
              </label>

              <input
                type="password"
                value={passwordForm[field.key as keyof typeof passwordForm]}
                onChange={(e) =>
                  setPasswordForm({
                    ...passwordForm,
                    [field.key]: e.target.value
                  })
                }
                className="w-full bg-gym-secondary border border-gym-red/30 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-gym-red transition-all"
              />
            </div>
          ))}

          {/* -------- Update Password Button (CONNECTED TO BACKEND) -------- */}
          <button
            onClick={async () => {
              try {
                // 🔥 API Call to Spring Boot
                await changePassword(passwordForm);

                alert("Password updated successfully");

                // Clear password fields
                setPasswordForm({
                  currentPassword: "",
                  newPassword: "",
                  confirmPassword: ""
                });
              } catch (error: any) {
                alert(error.response?.data || "Password update failed");
              }
            }}
            className="px-6 py-2.5 bg-gym-red text-white text-sm font-bold rounded-xl hover:bg-gym-red-hover hover:shadow-red-glow transition-all"
          >
            Update Password
          </button>
        </div>
      </motion.div>
    </div>
  );
}