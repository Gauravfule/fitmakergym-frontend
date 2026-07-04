import { FC } from "react"
import { Link } from "react-router-dom"
import { fitnessTools } from "../Data/fitnessTools"

const FitnessTools: FC = () => {
  return (
    <section className="relative py-20 px-6 bg-black overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 via-black to-orange-900/20 blur-3xl" />

      {/* Title */}
      <div className="relative z-10 max-w-7xl mx-auto mb-12 text-center">
        <h2 className="text-4xl font-bold text-white">
          Our Fitness <span className="text-red-500">Tools</span>
        </h2>
      </div>

      {/* Cards */}
      <div className="relative z-10 max-w-7xl mx-auto flex gap-6 overflow-x-auto scrollbar-hide">
        {fitnessTools.map((tool) => (
          <div
            key={tool.id}
            className="min-w-[280px] h-[320px] rounded-2xl bg-gradient-to-b from-white/5 to-black/60 backdrop-blur-md p-6 flex flex-col justify-between hover:scale-105 transition"
          >
            {/* Icon + Title */}
            <div className="flex flex-col items-center text-center">
              <img
                src={tool.icon}
                alt={tool.title}
                className="w-16 h-16 mb-6 brightness-0 invert"
              />
              <h3 className="text-xl font-bold text-white">
                {tool.title}
              </h3>
            </div>

            {/* Link */}
            <Link to={tool.path} className="mx-auto">
              <span className="text-red-500 font-medium flex items-center gap-2 hover:underline">
                Learn More <span>→</span>
              </span>
            </Link>
          </div>
        ))}
      </div>

      {/* Indicator */}
      <div className="relative z-10 flex gap-2 mt-8 justify-center">
        <span className="w-8 h-2 rounded-full bg-red-500"></span>
        <span className="w-8 h-2 rounded-full bg-white/20"></span>
      </div>
    </section>
  )
}

export default FitnessTools