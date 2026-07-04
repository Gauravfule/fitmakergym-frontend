import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import JoinCommunity from "./JoinCommunity";

export default function Plans() {
  const [billing, setBilling] = useState<"monthly" | "annually">("monthly");
  const [plansData, setPlansData] = useState<any>({
    monthly: [],
    annually: [],
  });
  const [showModal, setShowModal] =
  useState(false);

const [selectedPlan, setSelectedPlan] =
  useState<any>(null);

const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8081/api/plans")
      .then((res) => {
        const monthly: any[] = [];
        const annually: any[] = [];

        res.data.forEach((plan: any) => {
          const formattedPlan = {
            name: plan.name,
            price: plan.price,
            desc: plan.description,
            features: plan.features || [],
            highlight: plan.highlight,
          };

          if (plan.billingType === "monthly") {
            monthly.push(formattedPlan);
          } else if (plan.billingType === "annually") {
            annually.push(formattedPlan);
          }
        });

        setPlansData({
          monthly,
          annually,
        });
      })
      .catch((error) => {
        console.error("Error fetching plans:", error);
      });
  }, []);

  const handleChoosePlan = (plan: any) => {

  const email = localStorage.getItem("email");

  if (!email) {
    alert("Please login first");
    navigate("/login");
    return;
  }

  setSelectedPlan(plan);

  setShowModal(true);
};
const joinPlan = async () => {
  try {
    const email = localStorage.getItem("email");

    await axios.post(
      "http://localhost:8081/api/members/join-plan",
      {
        email: email,
        planName: selectedPlan.name,
      }
    );

    alert("Plan selected successfully!");

    setShowModal(false);

    navigate("/membership-success");

  } catch (error) {
    console.log(error);
    alert("Failed to join plan");
  }
};
  const plans = plansData[billing];

  return (
    <section className="bg-gym-bg py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Our <span className="text-gym-red">Plans</span>
          </h2>
          <p className="text-gym-muted max-w-xl mx-auto mb-8">
            Select The Plan That Suits Your Fitness Goals And Let Our Expert Coaches Guide You Every Step Of The Way.
          </p>

          <div className="inline-flex bg-gym-secondary rounded-full border border-gym-red/20 p-1">
            <button
              onClick={() => setBilling("monthly")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billing === "monthly"
                  ? "bg-gym-red text-white"
                  : "text-gym-muted hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling("annually")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billing === "annually"
                  ? "bg-gym-red text-white"
                  : "text-gym-muted hover:text-white"
              }`}
            >
              Annually
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan: any, i: number) => (
            <motion.div
              key={plan.name + i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`relative rounded-xl border p-6 flex flex-col transition-all ${
                plan.highlight
                  ? "border-gym-red bg-gym-card shadow-red-glow"
                  : "border-gym-red/30 bg-gym-card hover:border-gym-red/60"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gym-red text-white text-xs font-bold px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <p className="text-gym-red text-xs font-semibold text-center mb-1">
                Package
              </p>

              <h3 className="text-white font-black text-xl text-center uppercase mb-3">
                {plan.name}
              </h3>

              <p className="text-gym-red text-xs text-center mb-2">
                Description
              </p>

              <p className="text-gym-muted text-sm text-center mb-5 leading-relaxed">
                {plan.desc}
              </p>

              <p className="text-gym-red text-xs text-center mb-3">
                Features
              </p>

              <ul className="space-y-2 mb-8 flex-1">
                {plan.features?.map((f: any, index: number) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-gym-muted text-sm"
                  >
                    <Check className="w-4 h-4 text-gym-red shrink-0 mt-0.5" />
                    {typeof f === "string" ? f : f.feature}
                  </li>
                ))}
              </ul>

              <div className="text-center mb-5">
                <span className="text-white font-black text-4xl">
                  {plan.price}₹ 
                </span>
                <span className="text-gym-muted text-xs">/INR</span>
              </div>

              <button
                onClick={() => handleChoosePlan(plan)}
                className={`w-full py-3 rounded-full font-semibold text-white transition-all duration-200 ${
                  plan.highlight
                    ? "bg-gym-red hover:bg-gym-red-hover hover:shadow-red-glow"
                    : "bg-gradient-to-r from-red-700 to-red-800 hover:from-gym-red hover:to-gym-red-hover"
                }`}
              >
                Choose This Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      {showModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-gym-card border border-gym-red rounded-xl p-6 w-[400px]">
              <h2 className="text-white text-xl font-bold mb-3">
                Confirm Membership
              </h2>

              <p className="text-gym-muted mb-4">
                You selected:
              </p>

              <div className="bg-gym-secondary rounded-lg p-4 mb-5">
                <h3 className="text-gym-red font-bold text-lg">
                  {selectedPlan?.name}
                </h3>

                <p className="text-white">
                  ₹{selectedPlan?.price}
                </p>
              </div>

              <p className="text-gym-muted text-sm mb-6">
                Do you want to join this plan?
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg bg-gray-700 text-white"
                >
                  Cancel
                </button>

                <button
                  onClick={joinPlan}
                  className="px-4 py-2 rounded-lg bg-gym-red text-white"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
    </section>
  );
}