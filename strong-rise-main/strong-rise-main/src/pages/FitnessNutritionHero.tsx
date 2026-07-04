import heroImg from "@/assets/nutrition.png"
import { Check } from "lucide-react"

export default function FitnessNutritionHero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div>
          <p className="text-sm tracking-widest text-zinc-400 mb-4">
            FITNESS & NUTRITION COACH
          </p>

          <h1 className="text-5xl font-bold leading-tight">
            Lose weight, build muscle, get healthy.
          </h1>

          <p className="text-xl text-zinc-300 mt-4">
            Whatever your fitness goal, we have a coach for you!
          </p>

          <ul className="mt-8 space-y-4">
            {[
              "Get personalized training plans",
              "Weekly call with coach",
              "Nutrition plans for your lifestyle",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Check className="text-green-400" />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex gap-4 mt-10">
            <span className="px-5 py-2 rounded-full bg-white/10">
              700+ coaches
            </span>
            <span className="px-5 py-2 rounded-full bg-white/10">
              ⭐ 20,000+ reviews
            </span>
            <span className="px-5 py-2 rounded-full bg-white/10">
              400k+ transformations
            </span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative">
          <img
            src={heroImg}
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}