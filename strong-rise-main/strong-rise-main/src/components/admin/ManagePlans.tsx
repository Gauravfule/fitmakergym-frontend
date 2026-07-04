import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface Plan {
  id?: number;
  name: string;
  description: string;
  price: number;
  billingType: string;
  highlight: boolean;
}

export default function ManagePlans() {

  const [plans, setPlans] = useState<Plan[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const [formData, setFormData] = useState<Plan>({
    name: "",
    description: "",
    price: 0,
    billingType: "Monthly",
    highlight: false,
  });

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8081/api/plans"
      );

      setPlans(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async () => {

    try {

      if (editId) {

        await axios.put(
          `http://localhost:8081/api/plans/${editId}`,
          formData
        );

      } else {

        await axios.post(
          "http://localhost:8081/api/plans",
          formData
        );
      }

      fetchPlans();

      setShowModal(false);

      setEditId(null);

      setFormData({
        name: "",
        description: "",
        price: 0,
        billingType: "Monthly",
        highlight: false,
      });

    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (plan: Plan) => {

    setEditId(plan.id!);

    setFormData(plan);

    setShowModal(true);
  };

  const handleDelete = async (id: number) => {

    const confirmDelete =
      window.confirm("Delete this plan?");

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `http://localhost:8081/api/plans/${id}`
      );

      fetchPlans();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold text-white">
          Manage Plans
        </h1>

      

      </div>

      <div className="bg-gym-card rounded-xl overflow-hidden">

        <table className="w-full text-white">

          <thead className="bg-black/30">

            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Billing</th>
              <th className="p-4 text-left">Highlight</th>
              <th className="p-4 text-center">Actions</th>
            </tr>

          </thead>

          <tbody>

            {plans.map((plan) => (

              <tr
                key={plan.id}
                className="border-t border-white/10"
              >

                <td className="p-4">
                  {plan.name}
                </td>

                <td className="p-4">
                  ₹{plan.price}
                </td>

                <td className="p-4">
                  {plan.billingType}
                </td>

                <td className="p-4">
                  {plan.highlight ? "Yes" : "No"}
                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <button
                      onClick={() => handleEdit(plan)}
                      className="text-blue-400"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(plan.id!)
                      }
                      className="text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {showModal && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">

          <div className="bg-gym-card p-6 rounded-xl w-[500px]">

            <h2 className="text-white text-xl font-bold mb-4">

              {editId ? "Edit Plan" : "Add Plan"}

            </h2>

            <div className="space-y-3">

              <input
                type="text"
                placeholder="Plan Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                className="w-full p-3 rounded bg-black/30 text-white"
              />

              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value,
                  })
                }
                className="w-full p-3 rounded bg-black/30 text-white"
              />

              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: Number(e.target.value),
                  })
                }
                className="w-full p-3 rounded bg-black/30 text-white"
              />

              <select
                value={formData.billingType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    billingType: e.target.value,
                  })
                }
                className="w-full p-3 rounded bg-black/30 text-white"
              >
                <option>Monthly</option>
                <option>Yearly</option>
              </select>

              <label className="flex gap-2 text-white">

                <input
                  type="checkbox"
                  checked={formData.highlight}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      highlight: e.target.checked,
                    })
                  }
                />

                Highlight Plan

              </label>

            </div>

            <div className="flex justify-end gap-3 mt-5">

              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-600 rounded text-white"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-gym-red rounded text-white"
              >
                Save
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}