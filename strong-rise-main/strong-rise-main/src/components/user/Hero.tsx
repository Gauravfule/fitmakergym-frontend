import heroImg from "@/assets/hero-gym.jpg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const stats = [
  { value: "+ 10", label: "Coaches" },
  { value: "+ 100", label: "Positive Reviews" },
  { value: "0", label: "Workout Videos" },
  { value: "+ 10", label: "Trainers" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gym-bg flex items-center overflow-hidden pt-16">
      {/* Red radial glow BG */}
      <div className="absolute right-0 top-0 w-1/2 h-full">
        <div className="absolute inset-0 bg-gradient-to-l from-red-900/40 via-red-950/20 to-transparent" />
        <img
          src={heroImg}
          alt="Fitness hero"
          className="w-full h-full object-cover object-center opacity-80"
        />
      </div>

      {/* Radial overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-gym-bg via-gym-bg/90 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-2">
              Achieve Your
            </h1>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black italic leading-tight text-gym-red mb-2 uppercase">
              Fitness Goals
            </h1>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
              With FitMaker
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gym-muted text-base sm:text-lg leading-relaxed mb-8"
          >
            "Join The Fitmaker Community And Transform Your Fitness Journey. Our Expert Coaches And Personalized
            Programs Are Designed To Help You Achieve Your Goals And Exceed Your Expectations. Ready To Make A
            Change?"
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/joincommunity"
              className="px-8 py-3 bg-gym-red text-white font-semibold rounded-full hover:bg-gym-red-hover hover:shadow-red-glow transition-all duration-200 text-sm sm:text-base"
            >
              Start Your Journey
            </Link>
            <Link
              to="/plans"
              className="px-8 py-3 border border-gym-red text-gym-red font-semibold rounded-full hover:bg-gym-red hover:text-white transition-all duration-200 text-sm sm:text-base"
            >
              Explore Programs
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="grid grid-cols-2 gap-3 mt-12"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-gym-card/80 border border-gym-red/20 rounded-xl px-4 py-3 backdrop-blur"
              >
                <p className="text-white font-bold text-xl">{stat.value}</p>
                <p className="text-gym-muted text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
