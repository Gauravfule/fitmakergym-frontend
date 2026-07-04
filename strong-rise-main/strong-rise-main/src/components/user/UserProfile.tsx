import { motion } from "framer-motion";
import { getUserProfile,updateUserProfile, getMembershipByEmail,} from "../../services/userService";

import {
  User,
  Mail,
 Phone,
  Calendar,
  Shield,
  LogOut,
  Edit,
  Lock,
  Camera,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserProfile() {
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);

  const [membership, setMembership] = useState<any>(null);

  const [user, setUser] = useState<any>({
    name: "",
    email: "",
    role: "",
    phone: "",  
    password: "",
    profileImage: "",
  });

  useEffect(() => {
  const email = localStorage.getItem("email");

  if (!email) {
    navigate("/login");
    return;
  }

  loadProfile();
}, []);
 
 const loadProfile = async () => {
  try {
    const email = localStorage.getItem("email");

    const response = await getUserProfile(email!);

        if (response.data.role === "ADMIN") {
      navigate("/admin/dashboard");
      return;
    }
    
    setUser({
      name: response.data.name,
      email: response.data.email,
      role: response.data.role,
      phone: response.data.phoneNo,
      profileImage:
      response.data.profileImage ||
      "/default-user.png",
      password: "",
    });
    const memberResponse =
      await getMembershipByEmail(email!);

    setMembership(memberResponse.data);

  } catch (error) {
    console.log(error);
  }
};

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
    window.location.reload();
  };

 const handleSave = async () => {
  try {

    await updateUserProfile(user.email, {
      name: user.name,
      phoneNo: user.phone,
      profileImage:user.profileImage
    });

    alert("Profile Updated Successfully");

    localStorage.setItem("name", user.name);
    localStorage.setItem("phone", user.phone);

    setEditMode(false);

  } catch (error) {
    console.log(error);
    alert("Update Failed");
  }
};
  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setUser({
          ...user,
          profileImage: reader.result,
        });
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gym-bg pt-32 px-4 pb-10">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gym-card border border-gym-red/20 rounded-3xl overflow-hidden shadow-red-glow-sm"
        >

          {/* TOP BANNER */}
          <div className="h-56 bg-gradient-to-r from-red-700 via-red-600 to-black relative">

            {/* FITMAKER TEXT */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 text-center">
              <h1 className="text-5xl font-extrabold tracking-[6px] text-white drop-shadow-lg">
                FITMAKER GYM
              </h1>

              <p className="text-white/70 mt-2 italic text-lg">
                Transform Your Body • Transform Your Life
              </p>
            </div>

            {/* PROFILE IMAGE */}
            <div className="absolute -bottom-16 left-10 group">
              <img
                src={user.profileImage}
                alt="profile"
                className="w-36 h-36 rounded-full object-cover border-4 border-gym-bg shadow-2xl"
              />

              {/* IMAGE UPLOAD */}
              {editMode && (
                <label className="absolute bottom-2 right-2 bg-gym-red p-2 rounded-full cursor-pointer hover:scale-110 transition">
                  <Camera className="w-4 h-4 text-white" />

                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageUpload}
                  />
                </label>
              )}
            </div>
          </div>

          {/* USER DETAILS */}
          <div className="pt-24 pb-8 px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

            <div>
              {editMode ? (
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      name: e.target.value,
                    })
                  }
                  className="bg-gym-secondary border border-gym-red/20 rounded-xl px-4 py-2 text-white text-3xl font-bold outline-none"
                />
              ) : (
                <h1 className="text-3xl font-bold text-white">
                  {user.name}
                </h1>
              )}

              <p className="text-gym-muted mt-2 flex items-center gap-2">
                <Shield className="w-4 h-4 text-gym-red" />
                {user.role}
              </p>
            </div>

            <div className="flex items-center gap-4">

              {editMode ? (
                <button
                  onClick={handleSave}
                  className="px-5 py-3 rounded-2xl bg-green-600 text-white font-semibold"
                >
                  Save Changes
                </button>
              ) : (
                <button
                  onClick={() => setEditMode(true)}
                  className="px-5 py-3 rounded-2xl bg-gym-secondary border border-gym-red/20 text-white flex items-center gap-2 hover:border-gym-red transition"
                >
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </button>
              )}

              <button
                onClick={handleLogout}
                className="px-5 py-3 rounded-2xl bg-gym-red text-white flex items-center gap-2 hover:bg-gym-red-hover transition"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </motion.div>

        {/* INFO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 bg-gym-card border border-gym-red/20 rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-8">
              Personal Information
            </h2>

            <div className="space-y-6">

              {/* EMAIL */}
              <div className="flex items-center gap-4 bg-gym-secondary rounded-2xl p-5 border border-gym-red/10">
                <div className="w-12 h-12 rounded-xl bg-gym-red/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-gym-red" />
                </div>

                <div>
                  <p className="text-gym-muted text-sm">
                    Email Address
                  </p>

                  <p className="text-white font-semibold text-lg">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex items-center gap-4 bg-gym-secondary rounded-2xl p-5 border border-gym-red/10">
                <div className="w-12 h-12 rounded-xl bg-gym-red/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-gym-red" />
                </div>

                <div className="w-full">
                  <p className="text-gym-muted text-sm">
                    Phone Number
                  </p>

                  {editMode ? (
                    <input
                      type="text"
                      value={user.phone}
                      onChange={(e) =>
                        setUser({
                          ...user,
                          phone: e.target.value,
                        })
                      }
                      className="bg-transparent text-white font-semibold text-lg outline-none w-full"
                    />
                  ) : (
                    <p className="text-white font-semibold text-lg">
                      {user.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* PASSWORD */}
              <div className="flex items-center gap-4 bg-gym-secondary rounded-2xl p-5 border border-gym-red/10">
                <div className="w-12 h-12 rounded-xl bg-gym-red/20 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-gym-red" />
                </div>

                <div className="w-full">
                  <p className="text-gym-muted text-sm">
                    Change Password
                  </p>

                  <input
                    type="password"
                    placeholder="Enter New Password"
                    className="bg-transparent text-white font-semibold text-lg outline-none w-full"
                    value={user.password}
                    onChange={(e) =>
                      setUser({
                        ...user,
                        password: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-gym-card border border-gym-red/20 rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-8">
              Membership
            </h2>

            <div className="bg-gradient-to-br from-gym-red to-red-900 rounded-3xl p-6 shadow-red-glow">
              <p className="text-white/70 text-sm mb-2">
                Current Plan
              </p>

              <h3 className="text-white text-3xl font-bold">
                Premium
              </h3>

              <div className="mt-6 space-y-4">

               <div className="mt-6 space-y-3 text-white">

                <div>
                  <p className="text-white/70 text-sm">
                    Membership Plan
                  </p>

                  <h3 className="text-3xl font-bold">
                    {membership?.membershipPlan || "No Plan"}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>
                    Joined: {membership?.joiningDate || "-"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  <span>
                    Status: {membership?.status || "-"}
                  </span>
                </div>

              </div>

                <div className="flex items-center gap-3 text-white">
                  <Shield className="w-5 h-5" />
                  <span>Access All Features</span>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-gym-secondary rounded-2xl p-5 border border-gym-red/10">
              <p className="text-gym-muted text-sm mb-2">
                Fitness Goal
              </p>

              <h4 className="text-white text-xl font-bold">
                Muscle Gain 💪
              </h4>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}