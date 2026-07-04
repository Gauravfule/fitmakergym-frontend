import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Dumbbell,
  User,
  LogOut,
} from "lucide-react";
import MegaMenuCoaching from "./MegaMenuCoaching";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Fitness Planner", to: "/fitness-planner" },
  { label: "Coaching", to: "/trainers" },
  { label: "Membership", to: "/plans" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // ✅ USER STATE
  const [user, setUser] = useState<any>(null);

  const location = useLocation();
  const navigate = useNavigate();

  // ✅ CHECK LOGIN USER
      useEffect(() => {
      const isLoggedIn =
        localStorage.getItem("isLoggedIn");

      if (isLoggedIn === "true") {
        setUser({
          name: localStorage.getItem("name"),
          email: localStorage.getItem("email"),
          profileImage:
            localStorage.getItem("profileImage"),
        });
      }
    }, []);

  // ✅ LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    localStorage.removeItem("name");  
    localStorage.removeItem("email");
    localStorage.removeItem("profileImage");

    navigate("/login");

    window.location.reload();
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div className="bg-gym-secondary/80 backdrop-blur-xl border border-gym-red/20 rounded-2xl shadow-lg">
        <div className="px-6">
          <div className="flex items-center justify-between h-16">

            {/* LOGO */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gym-red rounded-lg flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>

              <div>
                <span className="text-white font-bold text-xl">
                  Fit<span className="text-gym-red">Maker</span>
                </span>

                <p className="text-gym-muted text-xs leading-none">
                  Transform Your Body
                </p>
              </div>
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => {
                // if (link.label === "Coaching") {
                //   return (
                //     <div key="Coaching" className="relative group">
                //       <span
                //         className="cursor-pointer text-sm font-medium text-white
                //         after:absolute after:left-0 after:-bottom-2 after:h-[2px]
                //         after:w-0 after:bg-sky-400
                //         after:transition-all after:duration-300
                //         group-hover:after:w-full"
                //       >
                //         Coaching
                //       </span>

                //       <MegaMenuCoaching />
                //     </div>
                //   );
                // }

                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={`relative text-sm font-medium text-white
                      after:absolute after:left-0 after:-bottom-2 after:h-[2px]
                      after:w-0 after:bg-sky-400
                      after:transition-all after:duration-300
                      hover:after:w-full
                      ${
                        location.pathname === link.to
                          ? "after:w-full text-sky-400"
                          : ""
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* ✅ BEFORE LOGIN */}
            {!user ? (
              <div className="hidden md:flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-5 py-2 rounded-full border border-gym-red text-gym-red text-sm font-medium hover:bg-gym-red hover:text-white transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-5 py-2 rounded-full bg-gym-red text-white text-sm font-medium hover:bg-gym-red-hover hover:shadow-red-glow transition"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              /* ✅ AFTER LOGIN */
              <div className="hidden md:flex items-center gap-4">

                {/* PROFILE */}
                <div
                  onClick={() => navigate("/profile")}
                  className="flex items-center gap-3 cursor-pointer bg-black/30 px-4 py-2 rounded-full border border-gym-red/20 hover:border-gym-red transition"
                >
                  {user.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt="profile"
                      className="w-10 h-10 rounded-full object-cover border border-gym-red"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gym-red flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                  )}

                  <div className="leading-tight">
                    <p className="text-white text-sm font-semibold">
                      {user.name}
                    </p>

                    <p className="text-gym-muted text-xs">
                      {user.email}
                    </p>
                  </div>
                </div>

                {/* LOGOUT */}
                <button
                  onClick={handleLogout}
                  className="p-3 rounded-full bg-gym-red text-white hover:bg-gym-red-hover transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* MOBILE BUTTON */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gym-red/20"
            >
              <div className="px-6 py-4 flex flex-col gap-4">

                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to === "#" ? "/" : link.to}
                    onClick={() => setOpen(false)}
                    className={`relative w-fit text-white font-medium
                      after:absolute after:left-0 after:-bottom-1 after:h-[2px]
                      after:w-0 after:bg-sky-400
                      after:transition-all after:duration-300
                      hover:after:w-full
                      ${
                        location.pathname === link.to
                          ? "after:w-full text-sky-400"
                          : ""
                      }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* ✅ MOBILE AUTH */}
                {!user ? (
                  <div className="flex gap-3 pt-4 border-t border-gym-red/20">
                    <Link
                      to="/login"
                      onClick={() => setOpen(false)}
                      className="flex-1 py-2 text-center rounded-full border border-gym-red text-gym-red"
                    >
                      Login
                    </Link>

                    <Link
                      to="/register"
                      onClick={() => setOpen(false)}
                      className="flex-1 py-2 text-center rounded-full bg-gym-red text-white"
                    >
                      Sign Up
                    </Link>
                  </div>
                ) : (
                  <div className="pt-4 border-t border-gym-red/20 flex flex-col gap-3">

                    <div
                      onClick={() => {
                        navigate("/profile");
                        setOpen(false);
                      }}
                      className="flex items-center gap-3"
                    >
                      {user.profileImage ? (
                        <img
                          src={user.profileImage}
                          alt="profile"
                          className="w-12 h-12 rounded-full object-cover border border-gym-red"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-gym-red flex items-center justify-center">
                          <User className="w-5 h-5 text-white" />
                        </div>
                      )}

                      <div>
                        <p className="text-white font-semibold">
                          {user.name}
                        </p>

                        <p className="text-gym-muted text-sm">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleLogout}
                      className="w-full py-2 rounded-full bg-gym-red text-white"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}