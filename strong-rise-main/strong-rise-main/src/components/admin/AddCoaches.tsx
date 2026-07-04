import React, { useState } from "react";
import { User, Mail, Phone, Dumbbell, Image } from "lucide-react";
import { addCoach } from "../../services/coachService";

const AddCoaches = () => {
  const [rating, setRating] = useState(0);

  // ✅ STATES (logic only, UI unchanged)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [bio, setBio] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("specialization", specialization);
      formData.append("experience", experience);
      formData.append("rating", rating.toString());
      formData.append("bio", bio);

      if (imageFile) {
        formData.append("image", imageFile);
      }

      const data = await addCoach(formData);

      console.log("Coach Added:", data);
      alert("Coach added successfully ✅");

      // reset (optional)
      setName("");
      setEmail("");
      setPhone("");
      setSpecialization("");
      setExperience("");
      setRating(0);
      setBio("");
      setImageFile(null);

    } catch (error) {
      console.error(error);
      alert("Error adding coach ❌");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Add Coach</h1>
        <p className="text-gray-400">Add new trainer to your gym</p>
      </div>

      <div className="bg-zinc-900 rounded-2xl shadow-lg p-6 max-w-4xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >

          <div>
            <label className="text-sm text-gray-400">Full Name</label>
            <div className="flex items-center bg-zinc-800 mt-2 p-3 rounded-xl">
              <User className="text-gray-400 mr-2" size={18} />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter coach name"
                className="bg-transparent outline-none w-full text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-400">Email</label>
            <div className="flex items-center bg-zinc-800 mt-2 p-3 rounded-xl">
              <Mail className="text-gray-400 mr-2" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="bg-transparent outline-none w-full text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-400">Phone</label>
            <div className="flex items-center bg-zinc-800 mt-2 p-3 rounded-xl">
              <Phone className="text-gray-400 mr-2" size={18} />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
                className="bg-transparent outline-none w-full text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-400">Specialization</label>
            <div className="flex items-center bg-zinc-800 mt-2 p-3 rounded-xl">
              <Dumbbell className="text-gray-400 mr-2" size={18} />
              <input
                type="text"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                placeholder="e.g. Strength, Cardio"
                className="bg-transparent outline-none w-full text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-400">
              Experience (Years)
            </label>
            <input
              type="number"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="Enter experience"
              className="w-full mt-2 p-3 rounded-xl bg-zinc-800 outline-none text-white"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Rating (1-5)</label>
            <input
              type="number"
              min="1"
              max="5"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              placeholder="Enter rating"
              className="w-full mt-2 p-3 rounded-xl bg-zinc-800 outline-none text-white"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Profile Image</label>
            <div className="flex items-center bg-zinc-800 mt-2 p-3 rounded-xl">
              <Image className="text-gray-400 mr-2" size={18} />
              <input
                type="file"
                onChange={(e) =>
                  setImageFile(e.target.files ? e.target.files[0] : null)
                }
                className="bg-transparent text-gray-400"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="text-sm text-gray-400">Bio</label>
            <textarea
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Write about coach..."
              className="w-full mt-2 p-3 rounded-xl bg-zinc-800 outline-none text-white"
            />
          </div>

          <div className="md:col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 px-10 py-3 rounded-xl font-semibold transition shadow-lg"
            >
              Add Coach
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCoaches;