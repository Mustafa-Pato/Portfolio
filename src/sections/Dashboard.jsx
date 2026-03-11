import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const performanceData = [
  { month: "Jan", performance: 65, target: 80 },
  { month: "Feb", performance: 72, target: 80 },
  { month: "Mar", performance: 78, target: 80 },
  { month: "Apr", performance: 70, target: 80 },
  { month: "May", performance: 85, target: 80 },
  { month: "Jun", performance: 90, target: 80 },
];

const kpis = [
  { title: "Avg Performance", value: "82%" },
  { title: "Dashboards Built", value: "20+" },
  { title: "Automation Projects", value: "15+" },
  { title: "Data Accuracy", value: "98%" },
];

const Dashboard = () => {
  return (
    <section
      id="dashboard"
      className="py-24 px-6 bg-[#0b0f19] border-t border-gray-800"
    >
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-cyan-400 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Analytics Dashboard
        </motion.h2>

        {/* KPI Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {kpis.map((kpi, index) => (
            <motion.div
              key={index}
              className="bg-[#111827] p-6 rounded-2xl border border-gray-800"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <p className="text-gray-400 text-sm">{kpi.title}</p>
              <h3 className="text-2xl font-bold text-cyan-400 mt-2">
                {kpi.value}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Line Chart */}
          <motion.div
            className="bg-[#111827] p-6 rounded-2xl border border-gray-800"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h3 className="text-lg font-semibold text-gray-300 mb-4">
              Monthly Performance vs Target
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="performance"
                  stroke="#22d3ee"
                  strokeWidth={3}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#ef4444"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar Chart */}
          <motion.div
            className="bg-[#111827] p-6 rounded-2xl border border-gray-800"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h3 className="text-lg font-semibold text-gray-300 mb-4">
              KPI Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Bar
                  dataKey="performance"
                  fill="#22d3ee"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
