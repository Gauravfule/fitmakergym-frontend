import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Edit, Trash2, Search } from "lucide-react";
import { getAllEquipment, deleteEquipment } from "../../services/equipmentService";

const conditionColors: Record<string, string> = {
  Excellent: "bg-green-900/30 text-green-400",
  Good: "bg-blue-900/30 text-blue-400",
  "Needs Service": "bg-yellow-900/30 text-yellow-400",
  Damaged: "bg-red-900/30 text-red-400",
};

export default function EquipmentList() {
  const [equipment, setEquipment] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllEquipment();
        setEquipment(data);
      } catch (error) {
        console.error("Error loading equipment:", error);
      }
    };

    fetchData();
  }, []);

  // ✅ SEARCH FILTER (UNCHANGED LOGIC)
  const filtered = equipment.filter(
    (e) =>
      e.name?.toLowerCase().includes(search.toLowerCase()) ||
      e.category?.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ DELETE FROM BACKEND
 const handleDelete = async (id: number) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this equipment?");

  if (!confirmDelete) return;

  try {
    await deleteEquipment(id);
    setEquipment(equipment.filter((e) => e.id !== id));
  } catch (error) {
    console.error("Delete failed:", error);
  }
};

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Equipment Inventory</h2>
          <p className="text-gym-muted text-sm">{equipment.length} items total</p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gym-muted" />
          <input
            type="text"
            placeholder="Search equipment..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-gym-card border border-gym-red/30 rounded-xl pl-9 pr-4 py-2 text-white placeholder-gym-muted text-sm focus:outline-none focus:border-gym-red transition-all w-64"
          />
        </div>
      </div>

      <div className="bg-gym-card border border-gym-red/20 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gym-red/20 bg-gym-secondary">
                {["#", "Equipment Name", "Category", "Quantity", "Condition", "Actions"].map((h) => (
                  <th
                    key={h}
                    className="text-left px-5 py-4 text-gym-muted text-xs font-semibold uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filtered.map((item, i) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-gym-red/10 hover:bg-gym-secondary/50 transition-colors"
                >
                  <td className="px-5 py-4 text-gym-muted text-sm">{item.id}</td>

                  <td className="px-5 py-4 text-white text-sm font-medium">
                    {item.name}
                  </td>

                  <td className="px-5 py-4">
                    <span className="bg-gym-red/10 text-gym-red text-xs px-2 py-1 rounded-full">
                      {item.category}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-white text-sm">
                    {item.quantity}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        conditionColors[item.condition] ||
                        "bg-gray-800 text-gray-400"
                      }`}
                    >
                      {item.condition}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 flex items-center justify-center bg-blue-900/20 hover:bg-blue-900/40 rounded-lg text-blue-400 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="w-8 h-8 flex items-center justify-center bg-red-900/20 hover:bg-red-900/40 rounded-lg text-gym-red transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="text-center py-10 text-gym-muted">
              No equipment found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}