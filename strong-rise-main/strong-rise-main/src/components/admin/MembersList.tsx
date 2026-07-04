import { motion } from "framer-motion";
import { Search, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";



const statusColors: Record<string, string> = {
  Active: "bg-green-900/30 text-green-400",
  Pending: "bg-yellow-900/30 text-yellow-400",
  Inactive: "bg-gray-800 text-gray-400",
};

export default function MembersList() {
  const [members, setMembers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [selectedMember, setSelectedMember] =
    useState<any>(null);


  // ✅ Fetch Members From Backend
  useEffect(() => {
    axios
      .get("http://localhost:8081/api/members/all")
      .then((res) => {
        setMembers(res.data);
      })
      .catch((err) => {
        console.error("Error fetching members:", err);
      });
  }, []);

  // ✅ Frontend Search Filter (unchanged logic)
  const filtered = members.filter(
    (m) =>
      m.name?.toLowerCase().includes(search.toLowerCase()) ||
      m.email?.toLowerCase().includes(search.toLowerCase())
  );

  const confirmDelete = async () => {
  try {

    await axios.delete(
      `http://localhost:8081/api/members/${selectedMember.id}`
    );

    setMembers(
      members.filter(
        (member) =>
          member.id !== selectedMember.id
      )
    );

    setShowDeleteModal(false);

    alert("Member deleted successfully");

  } catch (error) {

    console.error(error);

    alert("Delete failed");
  }
};

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Members</h2>
          <p className="text-gym-muted text-sm">
            {members.length} total members
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gym-muted" />
          <input
            type="text"
            placeholder="Search members..."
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
                {["Name", "Email", "Phone", "Plan", "Joining Date", "Status", "Actions"].map((h) => (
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
              {filtered.map((m, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-gym-red/10 hover:bg-gym-secondary/50 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gym-red rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {m.name?.charAt(0)}
                      </div>
                      <span className="text-white text-sm font-medium">
                        {m.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gym-muted text-sm">
                    {m.email}
                  </td>
                  <td className="px-5 py-4 text-gym-muted text-sm">
                    {m.phone}
                  </td>
                  <td className="px-5 py-4">
                    <span className="bg-gym-red/10 text-gym-red text-xs px-2 py-1 rounded-full">
                      {m.membershipPlan}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gym-muted text-sm">
                    {m.joiningDate}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        statusColors[m.status]
                      }`}
                    >
                      {m.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => {
                        setSelectedMember(m);
                        setShowDeleteModal(true);
                      }}
                      className="text-red-500 hover:text-red-400"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {
  showDeleteModal && (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      <div className="bg-gym-card border border-red-500 rounded-2xl p-6 w-[420px]">

        <h2 className="text-white text-2xl font-bold mb-4">
          Delete Member
        </h2>

        <p className="text-gym-muted mb-4">
          Are you sure you want to delete
          <span className="text-white font-semibold">
            {" "}
            {selectedMember?.name}
          </span>
          ?
        </p>

        <p className="text-red-400 text-sm mb-6">
          This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">

          <button
            onClick={() =>
              setShowDeleteModal(false)
            }
            className="px-4 py-2 bg-gray-700 text-white rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={confirmDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  )
}
    </div>
  );
}