import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getAllEquipment } from "../../services/equipmentService";

type Equipment = {
  id: number;
  name: string;
  imageUrl: string;
  quantity: number;
};

export default function Equipment() {
  const [equipmentData, setEquipmentData] = useState<Equipment[]>([]);

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllEquipment();
        setEquipmentData(data);
      } catch (error) {
        console.error("Error loading equipment:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="min-h-screen bg-gym-primary pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white">
            Gym <span className="text-gym-red">Equipment</span>
          </h1>
          <p className="text-gym-muted mt-3">
            Explore our high-quality gym equipment and check availability
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {equipmentData.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.03 }}
              className="bg-gym-secondary rounded-xl overflow-hidden border border-gym-red/20 hover:shadow-red-glow transition"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={
                    item.imageUrl
                      ? item.imageUrl
                      : "https://via.placeholder.com/300x200?text=Equipment"
                  }
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-white">
                  {item.name}
                </h3>

                <p className="text-sm text-gym-muted mt-2">
                  Available Units:
                  <span
                    className={`ml-2 font-semibold ${
                      item.quantity > 0
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {item.quantity}
                  </span>
                </p>

                <button
                  disabled={item.quantity === 0}
                  className="mt-4 w-full py-2 rounded-lg bg-gym-red text-white font-medium hover:bg-gym-red-hover transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {item.quantity > 0 ? "View Details" : "Out of Stock"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}