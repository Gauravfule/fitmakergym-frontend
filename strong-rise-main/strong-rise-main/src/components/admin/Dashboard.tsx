import { motion } from "framer-motion";
import { Users, UserCheck, Dumbbell, DollarSign, TrendingUp, Activity } from "lucide-react";
import { useEffect, useState } from "react";
import { getDashboardData } from "../../services/dashboardService";

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const step = Math.ceil(target / 50);
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev + step >= target) {
          clearInterval(timer);
          return target;
        }
        return prev + step;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [target]);

  return <span>{count.toLocaleString()}</span>;
}



export default function Dashboard() {

  const [dashboardData, setDashboardData] = useState<any>(null);

  const [loading, setLoading] = useState(true);

    const maxRevenue =
    Math.max(
    ...(dashboardData?.monthlyRevenue?.map(
      (m:any) => m.amount
    ) || [1])
    );

  useEffect(() => {
  fetchDashboard();
}, []);

const fetchDashboard = async () => {
  try {
    const data = await getDashboardData();
    setDashboardData(data);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
 }; 

 if (loading) {
  return (
    <div className="text-white text-center py-10">
      Loading Dashboard...
    </div>
  );
}

      const cards = [
        {
          label: "Total Members",
          value: dashboardData?.totalMembers || 0,
          icon: Users,
          change: "Live Data",
        },
        {
          label: "Total Coaches",
          value: dashboardData?.totalCoaches || 0,
          icon: UserCheck,
          change: "Live Data",
        },
        {
          label: "Total Equipment",
          value: dashboardData?.totalEquipment || 0,
          icon: Dumbbell,
          change: "Live Data",
        },
        {
          label: "Total Revenue",
          value: dashboardData?.totalRevenue || 0,
          icon: DollarSign,
          prefix: "₹",
          change: "Live Data",
        },
      ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Dashboard</h2>
        <p className="text-gym-muted text-sm">Welcome back, Admin. Here's what's happening today.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gym-card border border-gym-red/20 rounded-xl p-5 hover:border-gym-red/50 hover:shadow-red-glow-sm transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-gym-red/10 rounded-lg flex items-center justify-center">
                <card.icon className="w-5 h-5 text-gym-red" />
              </div>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-3xl font-black text-white mb-1">
              {card.prefix}
              <AnimatedCounter target={card.value} />
            </p>
            <p className="text-gym-muted text-sm">{card.label}</p>
            <p className="text-green-500 text-xs mt-1">{card.change}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Chart */}
        <div className="lg:col-span-2 bg-gym-card border border-gym-red/20 rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-semibold">Revenue Overview</h3>
              <p className="text-gym-muted text-xs">Last 6 months</p>
            </div>
            <Activity className="w-5 h-5 text-gym-red" />
          </div>
          <div className="flex items-end gap-3 h-40">
            {dashboardData?.monthlyRevenue?.map((m:any) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(m.amount / maxRevenue) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full bg-gym-red/70 hover:bg-gym-red rounded-t-sm transition-colors cursor-pointer relative group"
                  style={{ minHeight: 4 }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gym-secondary text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    ${m.amount.toLocaleString()}
                  </div>
                </motion.div>
                <span className="text-gym-muted text-xs">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick stats */}
        <div className="bg-gym-card border border-gym-red/20 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Plan Distribution</h3>
          {Object.entries(
                dashboardData?.planDistribution || {}
              ).map(([plan, count]: any) => (

                <div key={plan} className="mb-4">

                  <div className="flex justify-between text-sm mb-2">

                    <span className="text-gym-muted">
                      {plan}
                    </span>

                    <span className="text-white">
                      {count}
                    </span>

                  </div>

                  <div className="h-2 bg-gym-secondary rounded-full">
                    <div
                      className="h-2 bg-gym-red rounded-full"
                      style={{
                        width: `${Number(count) * 10}%`
                      }}
                    />
                  </div>

                </div>

              ))}
        </div>
      </div>

      {/* Recent Members */}
      <div className="bg-gym-card border border-gym-red/20 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-gym-red/10">
          <h3 className="text-white font-semibold">Recent Members</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gym-red/10">
                {["Name", "Plan", "Joining Date", "Status"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-gym-muted text-xs font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dashboardData?.recentMembers?.map((m:any, i:number) => (
                <tr key={i} className="border-b border-gym-red/5 hover:bg-gym-secondary/50 transition-colors">
                  <td className="px-5 py-3 text-white text-sm">{m.name}</td>
                  <td className="px-5 py-3">
                    <span className="bg-gym-red/10 text-gym-red text-xs px-2 py-1 rounded-full">{m.membershipPlan}</span>
                  </td>
                  <td className="px-5 py-3 text-gym-muted text-sm">{m.joiningDate}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        m.status === "Active"
                          ? "bg-green-900/30 text-green-400"
                          : m.status === "Pending"
                          ? "bg-yellow-900/30 text-yellow-400"
                          : "bg-gray-800 text-gray-400"
                      }`}
                    >
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
