import { motion } from "framer-motion";
import { TrendingDown, Dumbbell, Home, ClipboardList } from "lucide-react";

const stats = [
  { value: "96%", label: "Client Satisfaction", sub: "Our Members Love Their Results And Experience" },
  { value: "+5", label: "Years Of Experience", sub: "Trust In Our Proven Track Record Of Transforming" },
  { value: "20", label: "Active Members", sub: "Join Our Thriving Fitness Community" },
  { value: "24/7", label: "Support Available", sub: "Expert Assistance Whenever You Need It" },
];

const services = [
  {
    title: "LOSING WEIGHT",
    sub: "Click To Join Our Losing Weight Plans",
    desc: "Achieve Sustainable Weight Loss With Our Customized Programs, Designed To Help You Burn Fat And Build A Healthier, Leaner Body.",
    icon: TrendingDown,
    gradient: "from-red-900 to-gray-900",
  },
  {
    title: "BUILDING MUSCLE",
    sub: "Click To Join Our Building Muscle Plans",
    desc: "Develop Strength And Define Your Muscles With Tailored Programs Designed To Help You Gain Lean Mass Efficiently.",
    icon: Dumbbell,
    gradient: "from-gray-900 to-red-900",
  },
  {
    title: "TRAINING IN HOME",
    sub: "Click To See Our Ultimate Home Plans",
    desc: "Stay Fit And Strong With Our Effective Home Workout Plans, Requiring Minimal Equipment.",
    icon: Home,
    gradient: "from-red-900 to-gray-900",
  },
  {
    title: "GYM PLAN",
    sub: "Click, Enter Your Details, Get Your Plan!",
    desc: "Maximize Your Gym Sessions With Structured Plans That Guide You Towards Your Fitness Goals.",
    icon: ClipboardList,
    gradient: "from-gray-900 to-red-900",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

export default function Services() {
  return (
    <section className="bg-gym-bg py-20">
      {/* Stats bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-gym-red/10 rounded-xl overflow-hidden">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`p-6 bg-gym-secondary ${i !== stats.length - 1 ? "border-r border-gym-red/20" : ""}`}
            >
              <p className="text-gym-red text-3xl font-bold mb-1">{s.value}</p>
              <p className="text-white font-semibold text-sm mb-1">{s.label}</p>
              <p className="text-gym-muted text-xs">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Our <span className="text-gym-red">Services</span>
          </h2>
          <p className="text-gym-muted max-w-2xl mx-auto">
            At This Part You Can Easily Access All Of Our Services. Take A Look At Them And Choose Whichever You Want.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -5 }}
              className={`relative bg-gradient-to-b ${svc.gradient} rounded-xl border border-gym-red/20 p-6 cursor-pointer group overflow-hidden`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gym-red/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-gym-red/10 transition-all" />
              <svc.icon className="w-8 h-8 text-gym-red mb-4" />
              <h3 className="text-gym-red font-black text-sm uppercase tracking-wider mb-1">{svc.title}</h3>
              <p className="text-white text-xs font-medium mb-3">{svc.sub}</p>
              <p className="text-gym-muted text-xs leading-relaxed mb-5">{svc.desc}</p>
              <button className="flex items-center gap-2 text-gym-red text-xs font-semibold group-hover:gap-3 transition-all">
                {/* Learn More <span className="text-gym-red">→</span> */}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
