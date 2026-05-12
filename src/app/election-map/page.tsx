"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Map, Filter, BarChart3 } from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import { mockConstituencies } from "@/data/mock-constituencies";
import { mockParties } from "@/data/mock-parties";
import { PARTY_COLORS } from "@/lib/constants";
import { formatNumber } from "@/lib/utils";
import Link from "next/link";

// Simplified India state data for the SVG map
const stateMapData = [
  { name: "Uttar Pradesh", seats: 80, bjp: 33, inc: 6, sp: 37, others: 4, x: 320, y: 220, w: 70, h: 55 },
  { name: "Maharashtra", seats: 48, bjp: 9, inc: 13, ss: 7, others: 19, x: 240, y: 340, w: 65, h: 45 },
  { name: "West Bengal", seats: 42, bjp: 12, inc: 0, tmc: 29, others: 1, x: 430, y: 270, w: 40, h: 45 },
  { name: "Tamil Nadu", seats: 39, bjp: 0, inc: 9, dmk: 22, others: 8, x: 300, y: 480, w: 45, h: 40 },
  { name: "Bihar", seats: 40, bjp: 12, inc: 3, jdu: 12, others: 13, x: 380, y: 230, w: 45, h: 35 },
  { name: "Karnataka", seats: 28, bjp: 17, inc: 9, others: 2, x: 260, y: 420, w: 50, h: 40 },
  { name: "Gujarat", seats: 26, bjp: 25, inc: 1, others: 0, x: 190, y: 290, w: 50, h: 45 },
  { name: "Rajasthan", seats: 25, bjp: 14, inc: 11, others: 0, x: 220, y: 210, w: 60, h: 50 },
  { name: "Madhya Pradesh", seats: 29, bjp: 24, inc: 3, others: 2, x: 270, y: 280, w: 60, h: 40 },
  { name: "Kerala", seats: 20, bjp: 0, inc: 14, others: 6, x: 275, y: 500, w: 30, h: 40 },
  { name: "Delhi", seats: 7, bjp: 7, inc: 0, aap: 0, others: 0, x: 290, y: 190, w: 18, h: 18 },
  { name: "Punjab", seats: 13, bjp: 0, inc: 7, aap: 3, others: 3, x: 260, y: 155, w: 35, h: 25 },
  { name: "Odisha", seats: 21, bjp: 20, inc: 0, others: 1, x: 390, y: 330, w: 40, h: 35 },
  { name: "Andhra Pradesh", seats: 25, bjp: 3, inc: 0, tdp: 16, others: 6, x: 310, y: 400, w: 50, h: 40 },
  { name: "Telangana", seats: 17, bjp: 8, inc: 8, others: 1, x: 290, y: 380, w: 40, h: 25 },
  { name: "Jharkhand", seats: 14, bjp: 8, inc: 2, others: 4, x: 400, y: 270, w: 35, h: 25 },
  { name: "Assam", seats: 14, bjp: 11, inc: 3, others: 0, x: 480, y: 210, w: 40, h: 25 },
  { name: "Haryana", seats: 10, bjp: 5, inc: 5, others: 0, x: 280, y: 175, w: 30, h: 20 },
];

export default function ElectionMapPage() {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [selectedMetric, setSelectedMetric] = useState<"bjp" | "inc" | "seats">("seats");

  const getColor = (state: typeof stateMapData[0]) => {
    if (selectedMetric === "bjp") {
      const ratio = state.bjp / state.seats;
      return `rgba(255, 107, 53, ${0.2 + ratio * 0.8})`;
    }
    if (selectedMetric === "inc") {
      const ratio = state.inc / state.seats;
      return `rgba(25, 170, 237, ${0.2 + ratio * 0.8})`;
    }
    // Default: dominant party color
    const max = Math.max(state.bjp, state.inc, state.others || 0);
    if (state.bjp === max) return `rgba(255, 107, 53, ${0.3 + (state.bjp / state.seats) * 0.7})`;
    if (state.inc === max) return `rgba(25, 170, 237, ${0.3 + (state.inc / state.seats) * 0.7})`;
    return `rgba(147, 51, 234, 0.4)`;
  };

  const hoveredData = stateMapData.find((s) => s.name === hoveredState);

  return (
    <div className="min-h-screen bg-grid">
      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
              <Map className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold">India Election Map</h1>
          </div>
          <p className="text-slate-400">Interactive state-wise analysis of the Indian General Elections with party dominance heatmaps.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <div className="flex gap-2 mb-8">
          {[
            { key: "seats", label: "Dominant Party" },
            { key: "bjp", label: "BJP Seats" },
            { key: "inc", label: "INC Seats" },
          ].map((m) => (
            <button
              key={m.key}
              onClick={() => setSelectedMetric(m.key as typeof selectedMetric)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedMetric === m.key
                  ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                  : "glass text-slate-400 hover:text-slate-200"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map */}
          <GlassCard className="lg:col-span-2 p-4">
            <div className="relative">
              <svg viewBox="140 100 420 480" className="w-full h-auto max-h-[600px]">
                {/* Background */}
                <rect x="140" y="100" width="420" height="480" fill="transparent" />
                
                {stateMapData.map((state) => (
                  <g key={state.name}>
                    <motion.rect
                      x={state.x}
                      y={state.y}
                      width={state.w}
                      height={state.h}
                      rx={4}
                      fill={getColor(state)}
                      stroke={hoveredState === state.name ? "#6366f1" : "rgba(255,255,255,0.1)"}
                      strokeWidth={hoveredState === state.name ? 2 : 0.5}
                      onMouseEnter={() => setHoveredState(state.name)}
                      onMouseLeave={() => setHoveredState(null)}
                      className="cursor-pointer transition-all"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: Math.random() * 0.3 }}
                      whileHover={{ scale: 1.05 }}
                    />
                    <text
                      x={state.x + state.w / 2}
                      y={state.y + state.h / 2}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize={state.w < 25 ? 6 : 8}
                      fontWeight="600"
                      pointerEvents="none"
                      opacity={0.9}
                    >
                      {state.name.length > 10 ? state.name.substring(0, 8) + ".." : state.name}
                    </text>
                    <text
                      x={state.x + state.w / 2}
                      y={state.y + state.h / 2 + 12}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize={7}
                      pointerEvents="none"
                      opacity={0.6}
                    >
                      {state.seats} seats
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </GlassCard>

          {/* Info Panel */}
          <div className="space-y-4">
            {hoveredData ? (
              <GlassCard glowColor="indigo">
                <h3 className="text-xl font-bold mb-4">{hoveredData.name}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Total Seats</span>
                    <span className="text-slate-200 font-bold">{hoveredData.seats}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400" style={{ color: "#FF6B35" }}>BJP</span>
                    <span className="text-slate-200 font-bold">{hoveredData.bjp}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400" style={{ color: "#19AAED" }}>INC</span>
                    <span className="text-slate-200 font-bold">{hoveredData.inc}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Others</span>
                    <span className="text-slate-200 font-bold">{hoveredData.others || (hoveredData.seats - hoveredData.bjp - hoveredData.inc)}</span>
                  </div>
                  {/* Seat bar */}
                  <div className="mt-4">
                    <div className="w-full h-3 rounded-full flex overflow-hidden">
                      <div style={{ width: `${(hoveredData.bjp / hoveredData.seats) * 100}%`, backgroundColor: "#FF6B35" }} />
                      <div style={{ width: `${(hoveredData.inc / hoveredData.seats) * 100}%`, backgroundColor: "#19AAED" }} />
                      <div style={{ width: `${((hoveredData.seats - hoveredData.bjp - hoveredData.inc) / hoveredData.seats) * 100}%`, backgroundColor: "#9CA3AF" }} />
                    </div>
                  </div>
                </div>
              </GlassCard>
            ) : (
              <GlassCard>
                <p className="text-sm text-slate-400 text-center py-8">
                  Hover over a state to see detailed seat breakdown
                </p>
              </GlassCard>
            )}

            {/* Legend */}
            <GlassCard>
              <h4 className="text-sm font-semibold mb-3">Legend</h4>
              <div className="space-y-2">
                {[
                  { label: "BJP Dominant", color: "rgba(255, 107, 53, 0.8)" },
                  { label: "INC Dominant", color: "rgba(25, 170, 237, 0.8)" },
                  { label: "Others Dominant", color: "rgba(147, 51, 234, 0.6)" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-sm text-slate-400">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }} />
                    {item.label}
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Top states */}
            <GlassCard>
              <h4 className="text-sm font-semibold mb-3">Largest States by Seats</h4>
              <div className="space-y-2">
                {stateMapData
                  .sort((a, b) => b.seats - a.seats)
                  .slice(0, 5)
                  .map((s) => (
                    <div key={s.name} className="flex items-center justify-between text-sm">
                      <span className="text-slate-300">{s.name}</span>
                      <span className="text-indigo-400 font-semibold">{s.seats}</span>
                    </div>
                  ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
