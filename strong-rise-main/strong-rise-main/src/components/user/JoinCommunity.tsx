import { useState } from "react";
import axios from "axios";

const JoinCommunity = () => {

  // ✅ State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    membershipPlan: "",
    joiningDate: "",
    status: ""
  });

  // ✅ Handle Change
  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ✅ Handle Submit
  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8081/api/members/join",
        formData
      );

      alert(response.data);
      console.log(response.data);

    } catch (error) {
      console.error(error);
      alert("Error joining gym");
    }
  };

  return (
    <section className="relative py-24 bg-gradient-to-br from-black via-[#1a0f0f] to-black">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(220,38,38,0.25),transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14">

         {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl font-bold text-white">
            Join Our <span className="text-red-500">Fitness Community</span>
          </h2>

          <p className="mt-6 text-gray-300 max-w-xl">
            Sign Up Now To Unlock Exclusive Access To Personalized Workout Plans,
            Expert Coaching, And A Supportive Community That Will Help You Achieve
            Your Fitness Goals.
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">

            {[
              {
                title: "Personalized Workout Plans",
                highlight: "Personalized",
                text: "Customized routines that match your fitness level and goals, ensuring you achieve the best results efficiently.",
              },
              {
                title: "Expert Coaching",
                highlight: "Coaching",
                text: "Work with certified trainers who guide you every step to keep you on the right track.",
              },
              {
                title: "Community Support",
                highlight: "Support",
                text: "Join a vibrant community to share experiences, stay motivated, and get inspired.",
              },
              {
                title: "Exclusive Resources",
                highlight: "Resources",
                text: "Access premium content like workout videos, nutrition guides, and member-only perks.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#141414] rounded-xl p-6 shadow-lg hover:shadow-red-500/10 transition"
              >
                <h4 className="text-lg font-semibold text-white">
                  <span className="text-red-500">{item.highlight}</span>{" "}
                  {item.title.replace(item.highlight, "")}
                </h4>
                <p className="mt-3 text-sm text-gray-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-gradient-to-br from-[#7a0202] to-[#4a0000] rounded-2xl p-10 shadow-2xl">

          <h3 className="text-2xl font-bold text-white mb-8 text-center w-full">
            Join <span className="text-red-500">Now</span>
          </h3>

          {/* Name */}
          <div className="mb-5">
            <label className="text-white text-sm">Name</label>
            <div className="relative mt-2">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter Your Name"
                className="w-full bg-transparent border border-white/70 rounded-lg py-3 pl-12 text-white placeholder-gray-300 focus:outline-none focus:border-red-500"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white">👤</span>
            </div>
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="text-white text-sm">E-Mail</label>
            <div className="relative mt-2">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Your E-Mail"
                className="w-full bg-transparent border border-white/70 rounded-lg py-3 pl-12 text-white placeholder-gray-300 focus:outline-none focus:border-red-500"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white">✉️</span>
            </div>
          </div>

          {/* Phone */}
          <div className="mb-5">
            <label className="text-white text-sm">Phone</label>
            <div className="relative mt-2">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter Your Phone Number"
                className="w-full bg-transparent border border-white/70 rounded-lg py-3 pl-12 text-white placeholder-gray-300 focus:outline-none focus:border-red-500"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white">📞</span>
            </div>
          </div>

          {/* Plan */}
          <div className="mb-5">
            <label className="text-white text-sm">Membership Plan</label>
            <div className="relative mt-2">
              <select
                name="membershipPlan"
                value={formData.membershipPlan}
                onChange={handleChange}
                className="w-full bg-transparent border border-white/70 rounded-lg py-3 pl-4 text-white focus:outline-none focus:border-red-500"
              >
                <option className="text-black" value="">Select Plan</option>
                <option className="text-black" value="Basic">Basic - ₹999</option>
                <option className="text-black" value="Standard">Standard - ₹1499</option>
                <option className="text-black" value="Premium">Premium - ₹1999</option>
              </select>
            </div>
          </div>

          {/* Joining Date */}
          <div className="mb-5">
            <label className="text-white text-sm">Joining Date</label>
            <div className="relative mt-2">
              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                className="w-full bg-transparent border border-white/70 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Status */}
          <div className="mb-8">
            <label className="text-white text-sm">Status</label>
            <div className="relative mt-2">
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full bg-transparent border border-white/70 rounded-lg py-3 pl-4 text-white focus:outline-none focus:border-red-500"
              >
                <option className="text-black" value="Active">Active</option>
                <option className="text-black" value="Inactive">Inactive</option>
                <option className="text-black" value="Pending">Pending</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Join Gym
          </button>

        </div>
      </div>
    </section>
  );
};

export default JoinCommunity;