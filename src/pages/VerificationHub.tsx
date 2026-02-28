import { useState } from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  ShieldAlert,
  ShieldQuestion,
  ShieldX,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Clock,
  UserCheck,
} from "lucide-react";
import { cn } from "../components/Layout";

const claims = [
  {
    id: 1,
    text: "The city council voted unanimously to increase property taxes by 5% for the upcoming fiscal year.",
    source: "Local News Outlet",
    date: "2023-10-24",
    status: "Verified",
    votes: { up: 142, down: 3 },
    comments: 12,
    aiConfidence: 98,
  },
  {
    id: 2,
    text: "The new zoning laws will ban all single-family housing construction in the downtown district.",
    source: "Social Media Post",
    date: "2023-10-23",
    status: "Partially Supported",
    votes: { up: 45, down: 89 },
    comments: 34,
    aiConfidence: 45,
  },
  {
    id: 3,
    text: "Mayor Johnson allocated $2M from the emergency fund to renovate the city hall lobby.",
    source: "Anonymous Blog",
    date: "2023-10-22",
    status: "Not Supported",
    votes: { up: 12, down: 210 },
    comments: 56,
    aiConfidence: 12,
  },
  {
    id: 4,
    text: "The proposed transit expansion will connect the northern suburbs to the main rail line by 2026.",
    source: "Campaign Speech",
    date: "2023-10-21",
    status: "Insufficient Evidence",
    votes: { up: 23, down: 15 },
    comments: 8,
    aiConfidence: 30,
  },
];

const statusConfig = {
  Verified: {
    icon: ShieldCheck,
    color: "text-emerald-700",
    bg: "bg-emerald-100",
    border: "border-emerald-200",
  },
  "Partially Supported": {
    icon: ShieldAlert,
    color: "text-amber-700",
    bg: "bg-amber-100",
    border: "border-amber-200",
  },
  "Not Supported": {
    icon: ShieldX,
    color: "text-rose-700",
    bg: "bg-rose-100",
    border: "border-rose-200",
  },
  "Insufficient Evidence": {
    icon: ShieldQuestion,
    color: "text-slate-700",
    bg: "bg-slate-100",
    border: "border-slate-200",
  },
};

export default function VerificationHub() {
  const [filter, setFilter] = useState("All");

  const filteredClaims =
    filter === "All" ? claims : claims.filter((c) => c.status === filter);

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
            Hybrid Verification Hub
          </h2>
          <p className="text-slate-500 mt-1">
            Community-driven fact-checking powered by AI analysis.
          </p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
          Submit Claim for Review
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          "All",
          "Verified",
          "Partially Supported",
          "Not Supported",
          "Insufficient Evidence",
        ].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border",
              filter === status
                ? "bg-slate-800 text-white border-slate-800"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50",
            )}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="grid gap-6">
        {filteredClaims.map((claim) => {
          const config =
            statusConfig[claim.status as keyof typeof statusConfig];
          const StatusIcon = config.icon;

          return (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={claim.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border",
                      config.bg,
                      config.color,
                      config.border,
                    )}
                  >
                    <StatusIcon className="w-4 h-4" />
                    {claim.status}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock className="w-4 h-4" />
                    {claim.date}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-slate-900 mb-2 leading-tight">
                  "{claim.text}"
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Source: {claim.source}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                        <ThumbsUp className="w-5 h-5" />
                      </button>
                      <span className="text-sm font-medium text-slate-700">
                        {claim.votes.up}
                      </span>
                      <button className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                        <ThumbsDown className="w-5 h-5" />
                      </button>
                      <span className="text-sm font-medium text-slate-700">
                        {claim.votes.down}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <MessageSquare className="w-5 h-5" />
                      <span className="text-sm font-medium">
                        {claim.comments} Discussions
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 rounded-lg border border-indigo-100">
                      <UserCheck className="w-4 h-4 text-indigo-600" />
                      <span className="text-sm font-medium text-indigo-900">
                        AI Confidence: {claim.aiConfidence}%
                      </span>
                    </div>
                    <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline">
                      View Audit Log &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
