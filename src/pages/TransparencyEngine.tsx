import { useState } from "react";
import { motion } from "motion/react";
import {
  Activity,
  Share2,
  Eye,
  Filter,
  SlidersHorizontal,
  AlertTriangle,
  Network,
} from "lucide-react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const radarData = [
  { subject: "Source Diversity", A: 120, B: 110, fullMark: 150 },
  { subject: "Ideological Balance", A: 98, B: 130, fullMark: 150 },
  { subject: "Factual Density", A: 86, B: 130, fullMark: 150 },
  { subject: "Recency", A: 99, B: 100, fullMark: 150 },
  { subject: "Local Relevance", A: 85, B: 90, fullMark: 150 },
  { subject: "Engagement Velocity", A: 65, B: 85, fullMark: 150 },
];

const scatterData = [
  { x: 100, y: 200, z: 200, name: "Account A" },
  { x: 120, y: 100, z: 260, name: "Account B" },
  { x: 170, y: 300, z: 400, name: "Account C" },
  { x: 140, y: 250, z: 280, name: "Account D" },
  { x: 150, y: 400, z: 500, name: "Account E" },
  { x: 110, y: 280, z: 200, name: "Account F" },
  { x: 400, y: 100, z: 200, name: "Bot Cluster 1" },
  { x: 420, y: 120, z: 260, name: "Bot Cluster 2" },
  { x: 410, y: 110, z: 400, name: "Bot Cluster 3" },
];

export default function TransparencyEngine() {
  const [activeTab, setActiveTab] = useState("algorithm");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Transparency Engine
          </h2>
          <p className="text-slate-500 mt-1">
            Audit ranking algorithms and detect coordinated manipulation.
          </p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setActiveTab("algorithm")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "algorithm"
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Algorithmic Audit
          </button>
          <button
            onClick={() => setActiveTab("behavior")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "behavior"
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Behavior Detection
          </button>
        </div>
      </div>

      {activeTab === "algorithm" ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-indigo-600" />
                  Ranking Parameter Simulation
                </h3>
                <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
                  Reset Defaults
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  {[
                    { label: "Source Diversity Weight", value: 80 },
                    { label: "Factual Density Weight", value: 95 },
                    { label: "Engagement Velocity", value: 20 },
                    { label: "Recency Bias", value: 40 },
                  ].map((param, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-slate-700">
                          {param.label}
                        </span>
                        <span className="text-slate-500">{param.value}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        defaultValue={param.value}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>
                  ))}
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart
                      cx="50%"
                      cy="50%"
                      outerRadius="80%"
                      data={radarData}
                    >
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fill: "#64748b", fontSize: 12 }}
                      />
                      <PolarRadiusAxis
                        angle={30}
                        domain={[0, 150]}
                        tick={false}
                        axisLine={false}
                      />
                      <Radar
                        name="Current Algorithm"
                        dataKey="A"
                        stroke="#6366f1"
                        fill="#6366f1"
                        fillOpacity={0.4}
                      />
                      <Radar
                        name="Simulated Algorithm"
                        dataKey="B"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.4}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "12px",
                          border: "none",
                          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
                <Eye className="w-5 h-5 text-indigo-600" />
                Exposure Diversity Score
              </h3>
              <div className="flex items-center gap-8">
                <div className="w-32 h-32 rounded-full border-8 border-emerald-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-slate-900">84</span>
                </div>
                <div>
                  <p className="text-slate-600 mb-4">
                    The current algorithm configuration provides a high degree
                    of exposure diversity. Users are seeing content from a wide
                    range of sources and ideological viewpoints, minimizing echo
                    chamber effects.
                  </p>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <span className="w-3 h-3 rounded-full bg-indigo-500"></span>
                      High Source Variance
                    </div>
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                      Low Narrative Concentration
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-sm text-slate-300">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-slate-400" />
                Narrative Clustering
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                Real-time analysis of dominant narratives across ingested civic
                data.
              </p>
              <div className="space-y-4">
                {[
                  {
                    topic: "Infrastructure Spending",
                    share: 45,
                    color: "bg-indigo-500",
                  },
                  {
                    topic: "Zoning Law Changes",
                    share: 30,
                    color: "bg-emerald-500",
                  },
                  {
                    topic: "Municipal Budget Deficit",
                    share: 15,
                    color: "bg-amber-500",
                  },
                  {
                    topic: "Public Transit Expansion",
                    share: 10,
                    color: "bg-rose-500",
                  },
                ].map((cluster, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300">{cluster.topic}</span>
                      <span className="font-medium text-white">
                        {cluster.share}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div
                        className={`${cluster.color} h-2 rounded-full`}
                        style={{ width: `${cluster.share}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Network className="w-5 h-5 text-indigo-600" />
                  Coordinated Behavior Graph
                </h3>
                <div className="flex items-center gap-2 text-sm">
                  <span className="flex items-center gap-1 text-slate-600">
                    <span className="w-3 h-3 rounded-full bg-indigo-500"></span>{" "}
                    Organic
                  </span>
                  <span className="flex items-center gap-1 text-slate-600">
                    <span className="w-3 h-3 rounded-full bg-rose-500"></span>{" "}
                    Suspicious
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-6">
                Detecting bot-like patterns based on behavioral signals (posting
                velocity, identical phrasing, synchronized timing) without
                invasive identity tracking.
              </p>
              <div className="h-80 w-full bg-slate-50 rounded-xl border border-slate-100 p-4">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart
                    margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      type="number"
                      dataKey="x"
                      name="Posting Velocity"
                      stroke="#94a3b8"
                      tick={false}
                    />
                    <YAxis
                      type="number"
                      dataKey="y"
                      name="Content Similarity"
                      stroke="#94a3b8"
                      tick={false}
                    />
                    <ZAxis
                      type="number"
                      dataKey="z"
                      range={[60, 400]}
                      name="Network Centrality"
                    />
                    <Tooltip
                      cursor={{ strokeDasharray: "3 3" }}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "none",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                    />
                    <Scatter
                      name="Organic Activity"
                      data={scatterData.slice(0, 6)}
                      fill="#6366f1"
                      fillOpacity={0.6}
                    />
                    <Scatter
                      name="Coordinated Amplification"
                      data={scatterData.slice(6)}
                      fill="#f43f5e"
                      fillOpacity={0.8}
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm">
              <h3 className="text-lg font-semibold text-rose-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                Active Flags
              </h3>
              <div className="space-y-4">
                {[
                  {
                    id: "FLAG-092",
                    type: "Synchronized Posting",
                    target: "H.R. 432 Discussion",
                    severity: "High",
                  },
                  {
                    id: "FLAG-091",
                    type: "Identical Phrasing",
                    target: "Zoning Law Comments",
                    severity: "Medium",
                  },
                  {
                    id: "FLAG-090",
                    type: "Anomalous Velocity",
                    target: "Budget Amendment",
                    severity: "Low",
                  },
                ].map((flag, i) => (
                  <div
                    key={i}
                    className="bg-white p-4 rounded-xl border border-rose-100 shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-rose-600 bg-rose-100 px-2 py-1 rounded-md">
                        {flag.id}
                      </span>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          flag.severity === "High"
                            ? "bg-rose-100 text-rose-700"
                            : flag.severity === "Medium"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {flag.severity}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">
                      {flag.type}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Target: {flag.target}
                    </p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 px-4 py-2 bg-rose-600 text-white font-medium rounded-xl hover:bg-rose-700 transition-colors shadow-sm">
                Review All Flags
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
