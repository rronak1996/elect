"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Puzzle, Plus, X, Sparkles, BarChart3 } from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import AnimatedBarChart from "@/components/charts/AnimatedBarChart";
import { mockParties } from "@/data/mock-parties";

interface CoalitionParty { id: string; name: string; seats: number; color: string; }

export default function CoalitionPage() {
  const available = mockParties.filter(p => p.id !== "others").map(p => ({ id: p.id, name: p.shortName, seats: p.seatsWon, color: p.color }));
  const [alliance1, setAlliance1] = useState<CoalitionParty[]>([]);
  const [alliance2, setAlliance2] = useState<CoalitionParty[]>([]);

  const usedIds = [...alliance1, ...alliance2].map(p => p.id);
  const remaining = available.filter(p => !usedIds.includes(p.id));
  const total1 = alliance1.reduce((a, b) => a + b.seats, 0);
  const total2 = alliance2.reduce((a, b) => a + b.seats, 0);
  const majority = 272;

  const add = (party: CoalitionParty, alliance: 1 | 2) => {
    if (alliance === 1) setAlliance1([...alliance1, party]);
    else setAlliance2([...alliance2, party]);
  };
  const remove = (id: string, alliance: 1 | 2) => {
    if (alliance === 1) setAlliance1(alliance1.filter(p => p.id !== id));
    else setAlliance2(alliance2.filter(p => p.id !== id));
  };

  const chartData = [
    { name: "Alliance A", value: total1, color: "#6366f1" },
    { name: "Alliance B", value: total2, color: "#06b6d4" },
    { name: "Majority", value: majority, color: "#ffffff20" },
  ];

  return (
    <div className="min-h-screen bg-grid">
      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-red-500 flex items-center justify-center"><Puzzle className="w-5 h-5 text-white" /></div>
            <h1 className="text-2xl font-bold">Coalition Simulator</h1>
          </div>
          <p className="text-slate-400">Build party alliances and predict seat outcomes interactively.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Alliance A */}
          <GlassCard>
            <h3 className="text-lg font-semibold mb-1 text-indigo-400">Alliance A</h3>
            <p className="text-3xl font-bold mb-4">{total1} <span className="text-sm text-slate-500 font-normal">seats</span></p>
            <div className="space-y-2 mb-4 min-h-[120px]">
              {alliance1.map(p => (
                <div key={p.id} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} /><span className="text-sm text-slate-200">{p.name}</span></div>
                  <div className="flex items-center gap-2"><span className="text-sm font-bold text-slate-300">{p.seats}</span><button onClick={() => remove(p.id, 1)} className="text-red-400 hover:text-red-300"><X className="w-3 h-3" /></button></div>
                </div>
              ))}
            </div>
            {total1 >= majority ? <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">✓ MAJORITY</span> : <span className="text-xs text-slate-500">{majority - total1} more needed</span>}
          </GlassCard>

          {/* Available */}
          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">Available Parties</h3>
            <div className="space-y-2">
              {remaining.map(p => (
                <div key={p.id} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} /><span className="text-sm text-slate-200">{p.name}</span><span className="text-xs text-slate-500">{p.seats}</span></div>
                  <div className="flex gap-1">
                    <button onClick={() => add(p, 1)} className="px-2 py-0.5 rounded text-xs bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30">A</button>
                    <button onClick={() => add(p, 2)} className="px-2 py-0.5 rounded text-xs bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30">B</button>
                  </div>
                </div>
              ))}
              {remaining.length === 0 && <p className="text-sm text-slate-500 text-center py-4">All parties allocated</p>}
            </div>
          </GlassCard>

          {/* Alliance B */}
          <GlassCard>
            <h3 className="text-lg font-semibold mb-1 text-cyan-400">Alliance B</h3>
            <p className="text-3xl font-bold mb-4">{total2} <span className="text-sm text-slate-500 font-normal">seats</span></p>
            <div className="space-y-2 mb-4 min-h-[120px]">
              {alliance2.map(p => (
                <div key={p.id} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} /><span className="text-sm text-slate-200">{p.name}</span></div>
                  <div className="flex items-center gap-2"><span className="text-sm font-bold text-slate-300">{p.seats}</span><button onClick={() => remove(p.id, 2)} className="text-red-400 hover:text-red-300"><X className="w-3 h-3" /></button></div>
                </div>
              ))}
            </div>
            {total2 >= majority ? <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">✓ MAJORITY</span> : <span className="text-xs text-slate-500">{majority - total2} more needed</span>}
          </GlassCard>
        </div>

        {/* Comparison */}
        <GlassCard>
          <h3 className="text-lg font-semibold mb-4">Seat Comparison</h3>
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-slate-400">Majority Line: {majority} seats</span>
            </div>
            <div className="flex h-8 rounded-xl overflow-hidden bg-white/5">
              <motion.div animate={{ width: `${(total1 / 543) * 100}%` }} className="bg-indigo-500 flex items-center justify-center text-xs text-white font-bold">{total1 > 0 && total1}</motion.div>
              <motion.div animate={{ width: `${(total2 / 543) * 100}%` }} className="bg-cyan-500 flex items-center justify-center text-xs text-white font-bold">{total2 > 0 && total2}</motion.div>
            </div>
          </div>
          <AnimatedBarChart data={chartData} height={200} />
        </GlassCard>
      </div>
    </div>
  );
}
