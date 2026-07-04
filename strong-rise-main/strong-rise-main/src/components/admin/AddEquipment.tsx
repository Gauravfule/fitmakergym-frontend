import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { addEquipment } from "../../services/equipmentService";

export default function AddEquipment() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: "",
    purchaseDate: "",
    condition: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // ✅ CONNECTED TO BACKEND
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      // DTO format
      formData.append(
        "data",
        JSON.stringify({
          name: form.name,
          category: form.category,
          quantity: form.quantity,
          purchaseDate: form.purchaseDate,
          condition: form.condition,
        })
      );

      if (image) {
        formData.append("image", image);
      }

      await addEquipment(formData);

      setSubmitted(true);

      setTimeout(() => {
        setSubmitted(false);
        setForm({
          name: "",
          category: "",
          quantity: "",
          purchaseDate: "",
          condition: "",
        });
        setImage(null);
        setPreview(null);
      }, 3000);

    } catch (error) {
      console.error(error);
      alert("Failed to add equipment ❌");
    }
  };

  return (
    <div className="max-w-2xl space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-white">Add Equipment</h2>
        <p className="text-gym-muted text-sm">Fill in the details to add new equipment to the inventory.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gym-card border border-gym-red/20 rounded-xl p-6"
      >
        {submitted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center py-12 gap-4"
          >
            <CheckCircle className="w-16 h-16 text-green-400" />
            <p className="text-white font-semibold text-lg">Equipment Added Successfully!</p>
            <p className="text-gym-muted text-sm">The item has been added to the inventory.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">

            {[
              { label: "Equipment Name", name: "name", type: "text", placeholder: "e.g. Treadmill Pro X" },
              { label: "Quantity", name: "quantity", type: "number", placeholder: "e.g. 5" },
              { label: "Purchase Date", name: "purchaseDate", type: "date", placeholder: "" },
            ].map((field) => (
              <div key={field.name}>
                <label className="text-gym-muted text-sm mb-1.5 block">{field.label}</label>
                <input
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  required
                  className="w-full bg-gym-secondary border border-gym-red/30 rounded-xl px-4 py-3 text-white placeholder-gym-muted text-sm focus:outline-none focus:border-gym-red transition-all"
                />
              </div>
            ))}

            <div>
              <label className="text-gym-muted text-sm mb-1.5 block">Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full bg-gym-secondary border border-gym-red/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gym-red transition-all"
              >
                <option value="">Select Category</option>
                {["Cardio", "Strength", "Free Weights", "Bodyweight", "Flexibility", "Recovery"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-gym-muted text-sm mb-1.5 block">Condition</label>
              <select
                name="condition"
                value={form.condition}
                onChange={handleChange}
                required
                className="w-full bg-gym-secondary border border-gym-red/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gym-red transition-all"
              >
                <option value="">Select Condition</option>
                {["Excellent", "Good", "Needs Service", "Damaged"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-gym-muted text-sm mb-1.5 block">Equipment Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full bg-gym-secondary border border-gym-red/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gym-red"
              />

              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="mt-4 w-full h-48 object-cover rounded-xl border border-gym-red/30"
                />
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 bg-gym-red text-white font-bold rounded-xl hover:bg-gym-red-hover hover:shadow-red-glow transition-all text-sm"
            >
              Add Equipment
            </motion.button>
          </form>
        )}
      </motion.div>
    </div>
  );
}