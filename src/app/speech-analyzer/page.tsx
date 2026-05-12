"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mic, Sparkles, AlertTriangle, Loader2, BarChart3, Shield, Zap } from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import AnimatedBarChart from "@/components/charts/AnimatedBarChart";
import AnimatedPieChart from "@/components/charts/AnimatedPieChart";

interface AnalysisResult {
  emotionalTone: { joy: number; anger: number; fear: number; sadness: number; trust: number; surprise: number };
  propagandaScore: number;
  nationalismScore: number;
  aggressionLevel: number;
  promisesMade: string[];
  keywords: { word: string; frequency: number }[];
  summary: string;
}

export default function SpeechAnalyzerPage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyze = async () => {
    if (!text.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/ai/speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim() }),
      });
      const data = await res.json();
      setResult(data.analysis);
    } catch {
      // Use mock result
      setResult({
        emotionalTone: { joy: 25, anger: 15, fear: 10, sadness: 5, trust: 35, surprise: 10 },
        propagandaScore: 32,
        nationalismScore: 45,
        aggressionLevel: 18,
        promisesMade: ["Economic growth", "Job creation", "Infrastructure development"],
        keywords: [
          { word: "development", frequency: 12 },
          { word: "nation", frequency: 8 },
          { word: "people", frequency: 15 },
          { word: "growth", frequency: 7 },
          { word: "future", frequency: 6 },
        ],
        summary: "The speech focuses on development themes with moderate nationalist undertones. Emotional tone is primarily trust-building with low aggression. Multiple promises related to economic growth were identified.",
      });
    } finally {
      setLoading(false);
    }
  };

  const emotionData = result
    ? Object.entries(result.emotionalTone).map(([key, value]) => ({
        name: key.charAt(0).toUpperCase() + key.slice(1),
        value,
        color: { joy: "#10b981", anger: "#ef4444", fear: "#f59e0b", sadness: "#6366f1", trust: "#06b6d4", surprise: "#a855f7" }[key] || "#6366f1",
      }))
    : [];

  const keywordData = result
    ? result.keywords.map((k) => ({
        name: k.word,
        value: k.frequency,
        color: "#6366f1",
      }))
    : [];

  return (
    <div className="min-h-screen bg-grid">
      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <Mic className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold">Speech Analyzer</h1>
          </div>
          <p className="text-slate-400">AI-powered analysis of political speeches for tone, propaganda, and emotional manipulation.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Input */}
        <GlassCard className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Paste Speech Text</h3>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste the speech text here for AI analysis..."
            className="w-full h-48 p-4 rounded-xl glass text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none bg-transparent"
          />
          <div className="flex items-center justify-between mt-4">
            <span className="text-xs text-slate-500">{text.length} characters</span>
            <button
              onClick={analyze}
              disabled={!text.trim() || loading}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold disabled:opacity-40 hover:shadow-lg hover:shadow-orange-500/25 transition-all"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? "Analyzing..." : "Analyze Speech"}
            </button>
          </div>
        </GlassCard>

        {/* Results */}
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Score Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { label: "Propaganda Score", value: result.propagandaScore, icon: AlertTriangle, color: result.propagandaScore > 60 ? "text-red-400" : result.propagandaScore > 30 ? "text-amber-400" : "text-emerald-400" },
                { label: "Nationalism Score", value: result.nationalismScore, icon: Shield, color: "text-indigo-400" },
                { label: "Aggression Level", value: result.aggressionLevel, icon: Zap, color: result.aggressionLevel > 50 ? "text-red-400" : "text-emerald-400" },
              ].map((item, i) => (
                <GlassCard key={i}>
                  <div className="flex items-center gap-3 mb-3">
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                    <span className="text-sm text-slate-400">{item.label}</span>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className={`text-3xl font-bold ${item.color}`}>{item.value}</span>
                    <span className="text-sm text-slate-500 mb-1">/100</span>
                  </div>
                  <div className="mt-2 w-full bg-white/5 rounded-full h-2">
                    <div className={`h-2 rounded-full bg-gradient-to-r ${item.value > 60 ? "from-red-500 to-orange-500" : item.value > 30 ? "from-amber-500 to-yellow-500" : "from-emerald-500 to-teal-500"}`} style={{ width: `${item.value}%` }} />
                  </div>
                </GlassCard>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              <GlassCard>
                <h3 className="text-lg font-semibold mb-4">Emotional Tone Distribution</h3>
                <AnimatedPieChart data={emotionData} height={300} innerRadius={50} outerRadius={100} />
              </GlassCard>
              <GlassCard>
                <h3 className="text-lg font-semibold mb-4">Keyword Frequency</h3>
                <AnimatedBarChart data={keywordData} height={300} />
              </GlassCard>
            </div>

            {/* Summary + Promises */}
            <div className="grid lg:grid-cols-2 gap-6">
              <GlassCard glowColor="purple">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  <h3 className="text-lg font-semibold">AI Analysis Summary</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{result.summary}</p>
              </GlassCard>
              <GlassCard>
                <h3 className="text-lg font-semibold mb-4">Promises Detected</h3>
                <div className="space-y-2">
                  {result.promisesMade.map((p, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/3">
                      <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-cyan-400">{i + 1}</span>
                      </div>
                      <p className="text-sm text-slate-300">{p}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
