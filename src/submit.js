// submit.js
import { useState } from "react";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";
import { Play, Loader2, X, CheckCircle2, AlertTriangle } from "lucide-react";

const API_URL = "http://localhost:8000/pipelines/parse";
const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

// ── Stat card 
function Stat({ label, value, highlight }) {
  return (
    <div className="flex flex-col items-center gap-1 bg-slate-50 rounded-xl border border-slate-200 px-5 py-3">
      <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </span>
      <span className={`text-2xl font-bold ${highlight || "text-slate-800"}`}>
        {value}
      </span>
    </div>
  );
}

// ── Result Modal 
function ResultModal({ result, onClose }) {
  const isDAG = result.is_dag;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm mx-4 bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-200/60 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
              <CheckCircle2 size={16} className="text-blue-500" />
            </div>
            <span className="text-[15px] font-semibold text-slate-800">
              Pipeline Analysis
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
          >
            <X size={13} className="text-slate-500" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2.5 mb-5">
          <Stat label="Nodes" value={result.num_nodes} />
          <Stat label="Edges" value={result.num_edges} />
          <Stat
            label="Is DAG"
            value={isDAG ? "Yes" : "No"}
            highlight={isDAG ? "text-emerald-500" : "text-rose-500"}
          />
        </div>

        {/* Status banner */}
        <div
          className={`flex items-start gap-2.5 rounded-xl p-3 mb-5 ${
            isDAG
              ? "bg-emerald-50 border border-emerald-200"
              : "bg-rose-50 border border-rose-200"
          }`}
        >
          {isDAG ? (
            <CheckCircle2
              size={14}
              className="text-emerald-500 mt-0.5 flex-shrink-0"
            />
          ) : (
            <AlertTriangle
              size={14}
              className="text-rose-500 mt-0.5 flex-shrink-0"
            />
          )}
          <p
            className={`text-xs leading-relaxed ${isDAG ? "text-emerald-700" : "text-rose-700"}`}
          >
            {isDAG
              ? "Valid directed acyclic graph — no cycles detected. Your pipeline is ready to run."
              : "Cycle detected. Check your connections to ensure there are no loops in the pipeline."}
          </p>
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-700 text-white text-sm font-semibold transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
}

// ── Submit Button
export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (nodes.length === 0) {
      setError("Add at least one node before submitting.");
      setTimeout(() => setError(null), 3000);
      return;
    }
     setError(null);
    const hasErrors = nodes.some((node) => node.data?.hasError);

    if (hasErrors) {
      setError("Please fix validation errors before submitting.");
      return;
    }

    try {
      setLoading(true);
     
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      setResult(await res.json());
    } catch (err) {
      setError(`Cannot reach backend: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center gap-3 px-5 py-3 bg-white border-t border-slate-200">
        {error && (
          <div className="flex items-center gap-1.5 text-xs text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg">
            <AlertTriangle size={12} />
            {error}
          </div>
        )}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="
            flex items-center gap-2
            px-5 py-2 rounded-xl
            bg-blue-600 hover:bg-blue-700
            text-white text-sm font-semibold
            shadow-sm shadow-blue-200
            transition-all duration-150
            disabled:opacity-60 disabled:cursor-not-allowed
            hover:shadow-md hover:shadow-blue-200
            active:scale-95
          "
        >
          {loading ? (
            <>
              <Loader2 size={14} className="animate-spin" /> Analysing…
            </>
          ) : (
            <>
              <Play size={13} className="fill-white" /> Run Pipeline
            </>
          )}
        </button>
      </div>

      {result && (
        <ResultModal result={result} onClose={() => setResult(null)} />
      )}
    </>
  );
};
