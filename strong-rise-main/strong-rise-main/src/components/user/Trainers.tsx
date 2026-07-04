import { useEffect, useState } from "react";
import { getAllCoaches } from "../../services/coachService";

const Trainers = () => {

  // ✅ state for API data
  const [trainers, setTrainers] = useState<any[]>([]);

  // ✅ fetch from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllCoaches();
        setTrainers(data);
      } catch (error) {
        console.error("Error loading trainers:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="relative py-24 bg-gradient-to-br from-black via-[#1a0f0f] to-black overflow-hidden">

      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 relative">
        <div className="flex items-center justify-between">
          <h2 className="text-4xl font-bold text-white">
            Meet Our <span className="text-red-500">Trainers</span>
          </h2>

          <div className="flex gap-3">
            <button className="w-11 h-11 rounded-xl border border-white/30 text-white hover:bg-white/10">
              ←
            </button>
            <button className="w-11 h-11 rounded-xl border border-white/30 text-white hover:bg-white/10">
              →
            </button>
          </div>
        </div>

        <p className="mt-6 text-gray-300 max-w-2xl">
          At This Part You Can See Few Of The Many Positive Reviews Of Our Customers.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {trainers.map((trainer, i) => (
          <div
            key={trainer.id || i}
            className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#1c1c1c] to-[#111] group"
          >
            {/* Image */}
            <div className="h-[320px] flex items-end justify-center">
              <img
                src={
                  trainer.imageUrl
                    ? trainer.imageUrl
                    : "https://via.placeholder.com/300x300?text=Trainer"
                }
                alt={trainer.name}
                className="h-full object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.8)] group-hover:scale-105 transition"
              />
            </div>

            {/* Overlay text */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10 text-4xl font-bold tracking-widest">
              <span className="text-red-500">FITMAKER</span>&nbsp;
              <span className="text-orange-500">TRAINER</span>
            </div>

            {/* Content */}
            <div className="relative z-10 p-6 bg-black/70">
              <h3 className="text-xl font-semibold text-white">
                {trainer.name}
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                {trainer.specialization}
              </p>

              <button className="mt-4 text-sm text-red-500 flex items-center gap-2 hover:gap-3 transition-all">
                {/* Learn More <span>→</span> */}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All */}
      <div className="flex justify-center mt-14">
        <button className="px-6 py-2 rounded-full border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-black transition">
          View All →
        </button>
      </div>
    </section>
  );
};

export default Trainers;