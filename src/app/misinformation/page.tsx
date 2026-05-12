"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Search, Loader2, Sparkles, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";

interface FactCheckResult {
  claim: string;
  verdict: "true" | "false" | "misleading" | "unverified";
  score: number;
  sourceTrust: number;
  explanation: string;
}

const mockResults: FactCheckResult[] = [
  { claim: "India's GDP grew 8.4% in Q3 2024", verdict: "true", score: 92, sourceTrust: 95, explanation: "Verified by RBI and government data sources." },
  { claim: "Party X won 400+ seats in 2024", verdict: "false", score: 8, sourceTrust: 15, explanation: "No party crossed 300 seats. NDA total was 292." },
  { claim: "Voter turnout was highest ever in 2024", verdict: "misleading", score: 35, sourceTrust: 50, explanation: "Total voters increased, but turnout % was lower than 2019." },
];

export default function MisinformationPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<FactCheckResult[]>(mockResults);

  const check = () => { setLoading(true); setTimeout(() => { setResults([{ claim: query, verdict: "unverified", score: 45, sourceTrust: 30, explanation: "This claim requires further verification from official sources." }, ...results]); setQuery(""); setLoading(false); }, 1500); };

  const verdictStyle = (v: string) => {
    if (v === "true") return { icon: <CheckCircle className="w-5 h-5 text-emerald-400" />, color: "text-emerald-400 bg-emerald-500/10", label: "TRUE" };
    if (v === "false") return { icon: <XCircle className="w-5 h-5 text-red-400" />, color: "text-red-400 bg-red-500/10", label: "FALSE" };
    if (v === "misleading") return { icon: <AlertTriangle className="w-5 h-5 text-amber-400" />, color: "text-amber-400 bg-amber-500/10", label: "MISLEADING" };
    return { icon: <Search className="w-5 h-5 text-slate-400" />, color: "text-slate-400 bg-slate-500/10", label: "UNVERIFIED" };
  };

  return (
    <div className="min-h-screen bg-grid">
      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center"><ShieldCheck className="w-5 h-5 text-white" /></div>
            <h1 className="text-2xl font-bold">Misinformation Detection</h1>
          </div>
          <p className="text-slate-400">AI-powered fact checking and claim verification for election-related content.</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <GlassCard className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Check a Claim</h3>
          <div className="flex gap-3">
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Enter a claim to fact-check..." className="flex-1 px-4 py-3 rounded-xl glass text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" onKeyDown={(e) => e.key === "Enter" && check()} />
            <button onClick={check} disabled={!query.trim() || loading} className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold disabled:opacity-40 hover:shadow-lg transition-all">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            </button>
          </div>
        </GlassCard>
        <div className="space-y-4">
          {results.map((r, i) => {
            const v = verdictStyle(r.verdict);
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <GlassCard>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">{v.icon}</div>
                    <div className="flex-1">
                      <p className="text-slate-200 font-medium mb-2">&ldquo;{r.claim}&rdquo;</p>
                      <p className="text-sm text-slate-400 mb-3">{r.explanation}</p>
                      <div className="flex flex-wrap gap-3">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${v.color}`}>{v.label}</span>
                        <span className="text-xs text-slate-500">Authenticity: <strong className="text-slate-300">{r.score}%</strong></span>
                        <span className="text-xs text-slate-500">Source Trust: <strong className="text-slate-300">{r.sourceTrust}%</strong></span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
