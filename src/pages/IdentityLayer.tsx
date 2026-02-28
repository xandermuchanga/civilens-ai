import { motion } from "motion/react";
import {
  Shield,
  Key,
  Fingerprint,
  Lock,
  UserCheck,
  EyeOff,
  Activity,
} from "lucide-react";

export default function IdentityLayer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Privacy-Preserving Identity
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          CiviLens AI uses a light proof-of-personhood model. We verify you are
          human to prevent manipulation, but we do not store invasive personal
          data. Pseudonymous participation is encouraged.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
              <Fingerprint className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Your Identity Status
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
                <span className="text-sm font-medium text-emerald-700">
                  Verified Human
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-500">
                  Pseudonym
                </span>
                <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
                  Change
                </button>
              </div>
              <p className="text-lg font-mono font-medium text-slate-900">
                Anon_Civic_8492
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-500">
                  Reputation Score
                </span>
                <span className="text-xs font-medium text-emerald-600">
                  Top 15%
                </span>
              </div>
              <div className="flex items-end gap-2">
                <p className="text-3xl font-bold text-slate-900">85</p>
                <p className="text-sm text-slate-500 mb-1">/ 100</p>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5 mt-3">
                <div
                  className="bg-indigo-600 h-1.5 rounded-full"
                  style={{ width: "85%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-sm text-slate-300">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Shield className="w-6 h-6 text-indigo-400" />
              Security & Privacy Controls
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-slate-800 rounded-lg text-emerald-400 mt-1">
                  <EyeOff className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Zero-Knowledge Proofs
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Your identity is verified without storing PII. We only know
                    you are a unique human.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-slate-800 rounded-lg text-blue-400 mt-1">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Encrypted Authentication
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    All sessions use end-to-end encryption. No central database
                    of passwords.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-slate-800 rounded-lg text-amber-400 mt-1">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Rate Limiting Active
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    To prevent automated manipulation, actions are rate-limited
                    based on reputation score.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Export Activity Log
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Download your verification history.
              </p>
            </div>
            <button className="px-4 py-2 bg-slate-100 text-slate-700 font-medium rounded-xl hover:bg-slate-200 transition-colors text-sm">
              Download JSON
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
