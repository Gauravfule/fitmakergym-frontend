import trainer1 from "@/assets/trainer-1.png"
import trainer2 from "@/assets/trainer-2.png"

const coaches = [
  {
    name: "Ruchi Bhardwaj",
    rating: 5,
    coached: 2224,
    tier: "ELITE",
    img: trainer1,
  },
  {
    name: "Ajay Yadav",
    rating: 4.9,
    coached: 890,
    tier: "BASIC",
    img: trainer2,
  },
]

export default function FitnessNutritionCoaches() {
  return (
    <section className="bg-black min-h-screen text-white px-6 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-[260px_1fr] gap-10">

        {/* SIDEBAR */}
        <aside className="bg-white/5 rounded-2xl p-4 space-y-4">
          {[
            "Fitness & Nutrition",
            "Strength & Conditioning",
            "Yoga",
            "Zumba",
            "Injury Rehab",
          ].map((item) => (
            <button
              key={item}
              className="block w-full text-left px-4 py-3 rounded-xl hover:bg-white/10"
            >
              {item}
            </button>
          ))}
        </aside>

        {/* CONTENT */}
        <div>
          <h2 className="text-3xl font-bold mb-8">
            Fitness & Nutrition Coaches
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {coaches.map((coach) => (
              <div
                key={coach.name}
                className="bg-white/5 rounded-3xl p-6 text-center"
              >
                <img
                  src={coach.img}
                  className="w-28 h-28 mx-auto rounded-full mb-4"
                />

                <span className="text-xs px-3 py-1 rounded-full bg-orange-500">
                  {coach.tier}
                </span>

                <h3 className="text-lg font-semibold mt-3">
                  {coach.name}
                </h3>

                <p className="text-sm text-zinc-400">
                  ⭐ {coach.rating} • {coach.coached} coached
                </p>

                <button className="mt-6 w-full py-3 rounded-full bg-white text-black font-semibold">
                  See Plans
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}