import { motion } from "framer-motion";
import { Phone, Mail, Star,Trash2  } from "lucide-react";
import { useEffect, useState } from "react";
import { getAllCoaches,deleteCoach } from "../../services/coachService";

const avatarColors = [
  "from-red-700 to-red-900",
  "from-red-800 to-red-950",
  "from-rose-700 to-red-900",
  "from-red-600 to-red-800",
  "from-red-900 to-red-950",
  "from-rose-800 to-red-950",
];

export default function CoachesList() {

  // ✅ state for API data  
  const [coaches, setCoaches] = useState<any[]>([]);

  // ✅ fetch data
  useEffect(() => {
    const fetchCoaches = async () => {
      try {
        const data = await getAllCoaches();
        setCoaches(data);
      } catch (error) {
        console.error("Error fetching coaches:", error);
      }
    };

    fetchCoaches();
  }, []);

  const handleDelete = async (id: number) => {
  const confirmDelete = window.confirm("Delete this coach?");

  if (!confirmDelete) return;

  try {
    await deleteCoach(id);
    setCoaches(coaches.filter((c) => c.id !== id));
  } catch (error) {
    console.error("Delete failed:", error);
  }
};

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-white">Coaches</h2>
        <p className="text-gym-muted text-sm">
          {coaches.length} active coaches
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {coaches.map((coach, i) => (
          <motion.div
            key={coach.id || i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02, y: -3 }}
            className="bg-gym-card border border-gym-red/20 rounded-xl p-5 hover:border-gym-red/50 hover:shadow-red-glow-sm transition-all"
          >
            {/* Avatar */}
            <div className="flex items-center gap-4 mb-5">
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-2xl font-black shadow-red-glow-sm`}
              >
                {coach.name?.charAt(0)}
              </div>
              <div>
                <h3 className="text-white font-bold">{coach.name}</h3>
                <p className="text-gym-muted text-sm">{coach.specialization}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-yellow-400 text-xs font-semibold">
                    {coach.rating}
                  </span>
                  <span className="text-gym-muted text-xs">
                    · {coach.experience} yrs exp.
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-gym-red/10">
              <div className="flex items-center gap-2 text-gym-muted text-sm">
                <Phone className="w-4 h-4 text-gym-red shrink-0" />
                {coach.phone}
              </div>
              <div className="flex items-center gap-2 text-gym-muted text-sm">
                <Mail className="w-4 h-4 text-gym-red shrink-0" />
                {coach.email}
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="w-full py-2 border border-gym-red/40 text-gym-red text-sm rounded-lg hover:bg-gym-red hover:text-white transition-all">
                View Profile
              </button>

              <button
                onClick={() => handleDelete(coach.id)}
                className="w-10 flex items-center justify-center border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}