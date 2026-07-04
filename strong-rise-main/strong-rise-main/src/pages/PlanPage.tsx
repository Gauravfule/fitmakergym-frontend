import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Plans from "@/components/user/Plans";
import { motion } from "framer-motion";

export default function PlanPage() {
  return (
    <div className="bg-gym-bg min-h-screen">
      <Navbar />
      <div className="pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12 bg-gym-secondary"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Membership <span className="text-gym-red">Plans</span>
          </h1>
          <p className="text-gym-muted mt-2">Choose the plan that fits your goals</p>
        </motion.div>
        <Plans />
      </div>
      <Footer />
    </div>
  );
}
