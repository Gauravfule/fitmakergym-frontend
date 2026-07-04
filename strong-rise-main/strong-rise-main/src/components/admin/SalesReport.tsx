import { motion } from "framer-motion";
import { DollarSign, TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import { getSalesReport } from "../../services/reportService";



export default function SalesReport() {
  
  const [monthlyData, setMonthlyData] = useState<any[]>([]);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    try {
      const response = await getSalesReport();
      setMonthlyData(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const totalRevenue = monthlyData.reduce(
    (acc: number, m: any) => acc + m.revenue,
    0
  );

  const bestMonth =
  monthlyData.length > 0
    ? monthlyData.reduce((prev, current) =>
        prev.revenue > current.revenue ? prev : current
      )
    : null;

  const maxRevenue =
    monthlyData.length > 0
      ? Math.max(...monthlyData.map((m: any) => m.revenue))
      : 1;
      
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Sales Report</h2>
        <p className="text-gym-muted text-sm">Revenue and membership overview</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: DollarSign, sub: "All time", red: true },
          { label: "Best Month", value: bestMonth? `₹${bestMonth.revenue.toLocaleString()}`: "₹0",icon: TrendingUp,sub: bestMonth? bestMonth.month: "No Data",red: false},
          { label: "Avg Monthly", value: `₹${Math.round(totalRevenue / (monthlyData.length || 1)).toLocaleString()}`, icon: Calendar, sub: "Last 6 months", red: false },
        ].map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-gym-card border rounded-xl p-5 ${card.red ? "border-gym-red shadow-red-glow-sm" : "border-gym-red/20"}`}
          >
            <div className="flex items-center justify-between mb-3">
              <card.icon className={`w-5 h-5 ${card.red ? "text-gym-red" : "text-gym-muted"}`} />
            </div>
            <p className={`text-2xl font-black mb-1 ${card.red ? "text-gym-red" : "text-white"}`}>{card.value}</p>
            <p className="text-white text-sm font-medium">{card.label}</p>
            <p className="text-gym-muted text-xs">{card.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-gym-card border border-gym-red/20 rounded-xl p-6">
        <h3 className="text-white font-semibold mb-6">Monthly Revenue Chart</h3>
        <div className="flex items-end gap-4 h-48 mb-4">
          {monthlyData.map((m, i) => (
            <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-gym-muted text-xs">₹{(m.revenue / 1000).toFixed(1)}k</span>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(m.revenue / maxRevenue) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="w-full bg-gradient-to-t from-gym-red to-red-400 rounded-t-md relative group cursor-pointer"
                style={{ minHeight: 4 }}
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gym-secondary text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {m.members} members
                </div>
              </motion.div>
              <span className="text-gym-muted text-xs text-center truncate w-full">{m.month.split(" ")[0]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-gym-card border border-gym-red/20 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-gym-red/10">
          <h3 className="text-white font-semibold">Monthly Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gym-red/10 bg-gym-secondary">
                {["Month", "Revenue", "New Members", "Growth"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-gym-muted text-xs font-semibold uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {monthlyData.map((m, i) => (
                <tr key={i} className="border-b border-gym-red/5 hover:bg-gym-secondary/50 transition-colors">
                  <td className="px-5 py-3 text-white text-sm">{m.month}</td>
                  <td className="px-5 py-3 text-gym-red font-bold text-sm">₹{m.revenue.toLocaleString()}</td>
                  <td className="px-5 py-3 text-white text-sm">{m.members}</td>
                  <td className="px-5 py-3">
                    <div className={`flex items-center gap-1 text-sm ${m.growth >= 0 ? "text-green-400" : "text-red-400"}`}>
                      {m.growth >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {Math.abs(m.growth)}%
                    </div>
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
