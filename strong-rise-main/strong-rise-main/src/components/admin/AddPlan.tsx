import { useState } from "react";
import axios from "axios";

export default function AddPlan() {

  const [plan, setPlan] = useState({
    name: "",
    description: "",
    price: "",
    billingType: "monthly",
    highlight: false,
    features: ""
  });

  const handleChange = (e:any) => {
    const { name, value, type, checked } = e.target;

    setPlan({
      ...plan,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();

    try {

      // convert comma text → array
      const formattedFeatures = plan.features
        .split(",")
        .map((feature) => feature.trim());

      const response = await axios.post(
        "http://localhost:8081/api/plans",
        {
          name: plan.name,
          description: plan.description,
          price: Number(plan.price),
          billingType: plan.billingType,
          highlight: plan.highlight,
          features: formattedFeatures
        }
      );

      console.log(response.data);

      alert("Plan Added Successfully ✅");

      setPlan({
        name: "",
        description: "",
        price: "",
        billingType: "monthly",
        highlight: false,
        features: ""
      });

    } catch (error) {
      console.error(error);
      alert("Error Adding Plan ❌");
    }
  };

  return (
    <section className="bg-gym-bg min-h-screen py-20">
      <div className="max-w-xl mx-auto bg-gym-card border border-gym-red/30 p-8 rounded-xl">

        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          Add <span className="text-gym-red">Membership Plan</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="text-gym-muted text-sm">Plan Name</label>
            <input
              type="text"
              name="name"
              value={plan.name}
              onChange={handleChange}
              required
              className="w-full mt-2 p-3 rounded bg-gym-secondary text-white border border-gym-red/30 focus:border-gym-red outline-none"
              placeholder="Example: PRO PLAN"
            />
          </div>

          <div>
            <label className="text-gym-muted text-sm">Description</label>
            <textarea
              name="description"
              value={plan.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full mt-2 p-3 rounded bg-gym-secondary text-white border border-gym-red/30 focus:border-gym-red outline-none"
            />
          </div>

          <div>
            <label className="text-gym-muted text-sm">Price</label>
            <input
              type="number"
              name="price"
              value={plan.price}
              onChange={handleChange}
              required
              className="w-full mt-2 p-3 rounded bg-gym-secondary text-white border border-gym-red/30 focus:border-gym-red outline-none"
            />
          </div>

          <div>
            <label className="text-gym-muted text-sm">Billing Type</label>
            <select
              name="billingType"
              value={plan.billingType}
              onChange={handleChange}
              className="w-full mt-2 p-3 rounded bg-gym-secondary text-white border border-gym-red/30"
            >
              <option value="monthly">Monthly</option>
              <option value="annually">Annually</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="highlight"
              checked={plan.highlight}
              onChange={handleChange}
            />
            <label className="text-gym-muted text-sm">
              Mark as Most Popular
            </label>
          </div>

          <div>
            <label className="text-gym-muted text-sm">
              Features (comma separated)
            </label>
            <textarea
              name="features"
              value={plan.features}
              onChange={handleChange}
              rows={4}
              className="w-full mt-2 p-3 rounded bg-gym-secondary text-white border border-gym-red/30 focus:border-gym-red outline-none"
              placeholder="Access To Videos, Progress Tracking, Community Support"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-gym-red text-white font-semibold hover:bg-gym-red-hover hover:shadow-red-glow transition"
          >
            Add Plan
          </button>

        </form>
      </div>
    </section>
  );
}