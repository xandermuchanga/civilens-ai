import { motion } from "motion/react";
import {
  Activity,
  FileText,
  ShieldCheck,
  Users,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", claims: 400, verified: 240, flagged: 24 },
  { name: "Tue", claims: 300, verified: 139, flagged: 22 },
  { name: "Wed", claims: 200, verified: 980, flagged: 22 },
  { name: "Thu", claims: 278, verified: 390, flagged: 20 },
  { name: "Fri", claims: 189, verified: 480, flagged: 21 },
  { name: "Sat", claims: 239, verified: 380, flagged: 25 },
  { name: "Sun", claims: 349, verified: 430, flagged: 21 },
];

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Platform Overview
          </h2>
          <p className="text-slate-500">
            Real-time civic intelligence and verification metrics.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
          <span className="text-sm font-medium text-slate-600">
            System Healthy
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Documents Ingested",
            value: "12,493",
            icon: FileText,
            color: "text-blue-600",
            bg: "bg-blue-100",
          },
          {
            label: "Claims Verified",
            value: "8,234",
            icon: ShieldCheck,
            color: "text-emerald-600",
            bg: "bg-emerald-100",
          },
          {
            label: "Active Reviewers",
            value: "1,432",
            icon: Users,
            color: "text-indigo-600",
            bg: "bg-indigo-100",
          },
          {
            label: "Coordinated Flags",
            value: "89",
            icon: AlertTriangle,
            color: "text-amber-600",
            bg: "bg-amber-100",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4"
          >
            <div className={`p-3 rounded-xl ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Verification Activity
            </h3>
            <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
              View Report
            </button>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="colorVerified"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorClaims" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}`}
                />
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="claims"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorClaims)"
                />
                <Area
                  type="monotone"
                  dataKey="verified"
                  stroke="#10b981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorVerified)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Recent Alerts
          </h3>
          <div className="space-y-4">
            {[
              {
                title: "Coordinated Amplification Detected",
                time: "10m ago",
                type: "warning",
                desc: "Bot-like behavior on Bill H.R. 432",
              },
              {
                title: "New Budget PDF Ingested",
                time: "1h ago",
                type: "info",
                desc: "FY2025 Municipal Budget parsed",
              },
              {
                title: "High-Profile Claim Verified",
                time: "2h ago",
                type: "success",
                desc: "Consensus reached on infrastructure spending",
              },
              {
                title: "API Rate Limit Warning",
                time: "5h ago",
                type: "warning",
                desc: "Search API approaching limits",
              },
            ].map((alert, i) => (
              <div
                key={i}
                className="flex gap-4 items-start pb-4 border-b border-slate-100 last:border-0 last:pb-0"
              >
                <div
                  className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                    alert.type === "warning"
                      ? "bg-amber-500"
                      : alert.type === "success"
                        ? "bg-emerald-500"
                        : "bg-blue-500"
                  }`}
                />
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {alert.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{alert.desc}</p>
                  <p className="text-xs text-slate-400 mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
