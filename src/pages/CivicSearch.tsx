import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Search,
  FileText,
  Link as LinkIcon,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";

export default function CivicSearch() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<{
    summary: string;
    confidence: number;
    citations: { id: string; title: string; url: string; snippet: string }[];
  } | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setResults({
        summary:
          "Based on the analyzed public records, the proposed infrastructure bill allocates $1.2 billion for municipal broadband expansion. The funds are designated to be distributed over a 5-year period, prioritizing underserved rural communities. However, the exact distribution mechanism is currently under review by the oversight committee.",
        confidence: 92,
        citations: [
          {
            id: "1",
            title: "H.R. 432 - Infrastructure Expansion Act",
            url: "#",
            snippet:
              "...allocates $1.2 billion for municipal broadband expansion...",
          },
          {
            id: "2",
            title: "Oversight Committee Minutes - Oct 12",
            url: "#",
            snippet: "...distribution mechanism is currently under review...",
          },
        ],
      });
      setIsSearching(false);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Citation-Backed Civic Search
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Ask questions about laws, budgets, and public records. Every answer is
          generated using open-weight LLMs and strictly backed by verifiable
          citations.
        </p>
      </div>

      <form onSubmit={handleSearch} className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., What does the new zoning law say about affordable housing?"
          className="block w-full pl-12 pr-32 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm text-lg"
        />
        <button
          type="submit"
          disabled={isSearching || !query.trim()}
          className="absolute inset-y-2 right-2 px-6 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSearching ? "Searching..." : "Search"}
        </button>
      </form>

      {results && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-700 font-medium">
              <MessageSquare className="w-5 h-5" />
              AI Summary
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-500">Confidence Score:</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                {results.confidence}%
              </span>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <p className="text-slate-700 leading-relaxed text-lg">
              {results.summary}
            </p>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-400" />
                Sources & Citations
              </h4>
              <div className="grid gap-4">
                {results.citations.map((citation, idx) => (
                  <div
                    key={idx}
                    className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-200 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold flex-shrink-0">
                      {citation.id}
                    </div>
                    <div>
                      <a
                        href={citation.url}
                        className="text-indigo-600 font-medium hover:underline flex items-center gap-1"
                      >
                        {citation.title}
                        <LinkIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                      <p className="text-sm text-slate-600 mt-1 italic">
                        "{citation.snippet}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-amber-50 p-4 flex items-start gap-3 border-t border-amber-100">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              This summary is generated by an AI model based solely on ingested
              public records. Always verify critical information using the
              provided source links. No hallucinated outputs are permitted
              without citation.
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
