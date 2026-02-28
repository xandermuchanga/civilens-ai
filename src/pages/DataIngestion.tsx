import { useState } from "react";
import { motion } from "motion/react";
import {
  UploadCloud,
  FileText,
  Database,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";

export default function DataIngestion() {
  const [isDragging, setIsDragging] = useState(false);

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
            Public Data Ingestion
          </h2>
          <p className="text-slate-500 mt-1">
            Upload, scrape, and structure civic documents for AI analysis.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div
            className={`border-2 border-dashed rounded-2xl p-12 text-center transition-colors ${
              isDragging
                ? "border-indigo-500 bg-indigo-50"
                : "border-slate-300 bg-white hover:border-indigo-400 hover:bg-slate-50"
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
            }}
          >
            <div className="mx-auto w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Upload Civic Documents
            </h3>
            <p className="text-slate-500 mb-6 max-w-md mx-auto">
              Drag and drop PDFs, CSVs, or JSON files containing budgets, laws,
              or parliamentary records. OCR is automatically applied to scanned
              PDFs.
            </p>
            <button className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
              Select Files
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <Database className="w-5 h-5 text-slate-500" />
                Active Ingestion Pipelines
              </h3>
              <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                Configure Scrapers
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {[
                {
                  name: "City Council Minutes Scraper",
                  status: "Active",
                  lastRun: "10 mins ago",
                  items: 45,
                },
                {
                  name: "State Budget PDF Parser",
                  status: "Processing",
                  lastRun: "In Progress",
                  items: 12,
                },
                {
                  name: "Federal Legislation API Sync",
                  status: "Failed",
                  lastRun: "2 hours ago",
                  items: 0,
                },
              ].map((pipeline, i) => (
                <div
                  key={i}
                  className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        pipeline.status === "Active"
                          ? "bg-emerald-500"
                          : pipeline.status === "Processing"
                            ? "bg-blue-500 animate-pulse"
                            : "bg-rose-500"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {pipeline.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        Last run: {pipeline.lastRun}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-slate-900">
                      {pipeline.items} items
                    </p>
                    <p className="text-xs text-slate-500">processed</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-sm overflow-hidden text-slate-300">
            <div className="p-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-400" />
                Processing Log
              </h3>
            </div>
            <div className="p-4 space-y-3 font-mono text-xs h-96 overflow-y-auto">
              <div className="flex gap-2 text-emerald-400">
                <span>[10:42:01]</span>
                <span>SUCCESS: Embedded 45 chunks into Qdrant</span>
              </div>
              <div className="flex gap-2">
                <span>[10:41:55]</span>
                <span>INFO: Extracting tables from FY2024_Budget.pdf</span>
              </div>
              <div className="flex gap-2 text-amber-400">
                <span>[10:41:50]</span>
                <span>WARN: Low OCR confidence on page 12</span>
              </div>
              <div className="flex gap-2">
                <span>[10:41:45]</span>
                <span>INFO: Running OCR on scanned document...</span>
              </div>
              <div className="flex gap-2">
                <span>[10:41:42]</span>
                <span>INFO: Received file FY2024_Budget.pdf (2.4MB)</span>
              </div>
              <div className="flex gap-2 text-rose-400">
                <span>[10:35:12]</span>
                <span>
                  ERROR: Rate limit exceeded for API endpoint /v1/bills
                </span>
              </div>
              <div className="flex gap-2 text-emerald-400">
                <span>[10:30:00]</span>
                <span>SUCCESS: Normalized 120 records to PostgreSQL</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">
              Storage Metrics
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">
                    PostgreSQL (Structured)
                  </span>
                  <span className="font-medium text-slate-900">
                    45 GB / 100 GB
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full"
                    style={{ width: "45%" }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">
                    Qdrant (Vector Embeddings)
                  </span>
                  <span className="font-medium text-slate-900">
                    12 GB / 50 GB
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{ width: "24%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
