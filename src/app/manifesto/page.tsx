"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Sparkles, Upload, Loader2, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import AnimatedBarChart from "@/components/charts/AnimatedBarChart";

interface ManifestoResult {
  categories: { name: string; count: number; color: string }[];
  promises: { text: string; feasibility: number; status: string }[];
  summary: string;
  totalPromises: number;
}

const mockResult: ManifestoResult = {
  categories: [
    { name: "Economy", count: 12, color: "#6366f1" },
    { name: "Healthcare", count: 8, color: "#10b981" },
    { name: "Education", count: 10, color: "#06b6d4" },
    { name: "Infrastructure", count: 7, color: "#f59e0b" },
    { name: "Agriculture", count: 9, color: "#a855f7" },
  ],
  promises: [
    { text: "Create 10M new jobs annually", feasibility: 45, status: "ambitious" },
    { text: "Universal healthcare by 2030", feasibility: 35, status: "unrealistic" },
    { text: "Double farmer income", feasibility: 40, status: "ambitious" },
    { text: "Build 50 new airports", feasibility: 72, status: "realistic" },
    { text: "Free education till grade 12", feasibility: 65, status: "realistic" },
  ],
  summary: "The manifesto contains 46 promises across 5 categories. About 30% are feasible, 40% ambitious, and 30% unrealistic. Estimated cost exceeds ₹45L Cr over 5 years.",
  totalPromises: 46,
};

export default function ManifestoPage() {
  const [result, setResult] = useState<ManifestoResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");

  const analyze = () => { setLoading(true); setTimeout(() => { setResult(mockResult); setLoading(false); }, 1500); };
  const icon = (s: string) => s === "realistic" ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : s === "ambitious" ? <AlertCircle className="w-4 h-4 text-amber-400" /> : <XCircle className="w-4 h-4 text-red-400" />;
  const color = (s: string) => s === "realistic" ? "text-emerald-400 bg-emerald-500/10" : s === "ambitious" ? "text-amber-400 bg-amber-500/10" : "text-red-400 bg-red-500/10";

  return (
    <div className="min-h-screen bg-grid">
      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center"><FileText className="w-5 h-5 text-white" /></div>
            <h1 className="text-2xl font-bold">Manifesto Analyzer</h1>
          </div>
          <p className="text-slate-400">AI-powered promise tracking and feasibility analysis.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!result ? (
          <div className="max-w-2xl mx-auto">
            <GlassCard>
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center mx-auto mb-4"><Upload className="w-8 h-8 text-indigo-400" /></div>
                <h3 className="text-xl font-semibold mb-2">Upload or Paste Manifesto</h3>
              </div>
              <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste manifesto text here..." className="w-full h-48 p-4 rounded-xl glass text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none bg-transparent mb-4" />
              <button onClick={analyze} disabled={loading} className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold disabled:opacity-40 hover:shadow-lg transition-all">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />} {loading ? "Analyzing..." : "Analyze"}
              </button>
              <p className="text-center text-xs text-slate-500 mt-3">Demo uses sample data</p>
            </GlassCard>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <GlassCard><p className="text-sm text-slate-400 mb-1">Promises</p><p className="text-3xl font-bold text-indigo-400">{result.totalPromises}</p></GlassCard>
              <GlassCard><p className="text-sm text-slate-400 mb-1">Categories</p><p className="text-3xl font-bold text-cyan-400">{result.categories.length}</p></GlassCard>
              <GlassCard><p className="text-sm text-slate-400 mb-1">Avg Feasibility</p><p className="text-3xl font-bold text-emerald-400">{Math.round(result.promises.reduce((a, b) => a + b.feasibility, 0) / result.promises.length)}%</p></GlassCard>
            </div>
            <GlassCard className="mb-8"><h3 className="text-lg font-semibold mb-4">By Category</h3><AnimatedBarChart data={result.categories.map(c => ({ name: c.name, value: c.count, color: c.color }))} height={280} /></GlassCard>
            <GlassCard className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Promise Analysis</h3>
              <div className="space-y-3">{result.promises.map((p, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/3">{icon(p.status)}<div className="flex-1"><p className="text-sm text-slate-200">{p.text}</p></div><span className={`px-2 py-0.5 rounded text-xs font-bold ${color(p.status)}`}>{p.status.toUpperCase()}</span></div>
              ))}</div>
            </GlassCard>
            <GlassCard glowColor="purple"><div className="flex items-center gap-2 mb-4"><Sparkles className="w-5 h-5 text-purple-400" /><h3 className="text-lg font-semibold">AI Summary</h3></div><p className="text-sm text-slate-300 leading-relaxed">{result.summary}</p></GlassCard>
            <div className="mt-6 text-center"><button onClick={() => setResult(null)} className="px-6 py-2.5 rounded-xl glass text-slate-300 hover:text-white transition-colors">Analyze Another</button></div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
