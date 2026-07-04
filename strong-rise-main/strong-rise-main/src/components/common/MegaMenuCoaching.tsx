import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle } from "lucide-react";

// ✅ IMPORT IMAGES
import nutritionImg from "../../assets/nutrition.png";
import rehabImg from "../../assets/rehab.png";
import trainerImg from "../../assets/trainer-1.png";

const cards = [
  {
    title: "Fitness & Nutrition",
    desc: "Unlock your dream body with the right diet & workouts",
    image: nutritionImg,
    points: [
      "Expert-crafted programs",
      "Customized meal plans",
      "Progress tracking tools",
      "Dedicated nutrition coach",
    ],
    link: "/coaching/nutrition",
    highlight: true,
  },
  {
    title: "Online Personal Training",
    desc: "1-on-1 online sessions for Yoga, Zumba & more!",
    image: trainerImg,
    points: [
      "Live video sessions",
      "Certified trainers",
      "Flexible schedules",
      "Workout tracking",
    ],
    link: "/coaching/online",
  },
  {
    title: "Injury Rehabilitation",
    desc: "Bid pain goodbye with expert physiotherapists",
    image: rehabImg,
    points: [
      "Pain management programs",
      "Recovery tracking",
      "Therapist consultations",
      "Posture correction",
    ],
    link: "/coaching/rehab",
  },
];

export default function MegaMenuCoaching() {
  return (
    <div
      className="absolute left-1/2 top-full mt-6 -translate-x-1/2 w-[1100px]
      bg-black/90 backdrop-blur-xl rounded-3xl p-8
      border border-white/10 shadow-2xl
      opacity-0 translate-y-4 pointer-events-none
      group-hover:opacity-100 group-hover:translate-y-0
      group-hover:pointer-events-auto
      transition-all duration-300"
    >
      <div className="grid grid-cols-3 gap-6">
        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.link}
            className={`relative rounded-2xl p-6 border
              transition hover:border-sky-400/40
              ${
                card.highlight
                  ? "bg-slate-800/70 border-slate-600"
                  : "bg-black border-white/10"
              }`}
          >
            {/* IMAGE */}
            <img
              src={card.image}
              alt={card.title}
              className="w-16 h-16 rounded-xl object-cover mb-4"
            />

            <h3 className="text-xl font-semibold text-white">
              {card.title}
            </h3>

            <p className="text-sm text-zinc-400 mt-1 mb-4">
              {card.desc}
            </p>

            <ul className="space-y-2 text-sm text-zinc-300">
              {card.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-[2px]" />
                  {p}
                </li>
              ))}
            </ul>

            <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 text-white/60" />
          </Link>
        ))}
      </div>
    </div>
  );
}