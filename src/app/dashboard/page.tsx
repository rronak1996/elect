"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  LayoutDashboard, TrendingUp, Users, MapPin, Clock,
  ArrowUpRight, ArrowDownRight, Sparkles, RefreshCw,
  BarChart3, Activity, PieChart, History, Info
} from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import StatCard from "@/components/cards/StatCard";
import AnimatedBarChart from "@/components/charts/AnimatedBarChart";
import AnimatedPieChart from "@/components/charts/AnimatedPieChart";
import AnimatedLineChart from "@/components/charts/AnimatedLineChart";
import { mockParties } from "@/data/mock-parties";
import { mockConstituencies } from "@/data/mock-constituencies";
import { mockElections, liveStats } from "@/data/mock-elections";
import { cn, formatNumber } from "@/lib/utils";

// Seat data for bar chart
const seatData = mockParties
  .filter((p) => p.id !== "others")
  .sort((a, b) => b.seatsWon - a.seatsWon)
  .slice(0, 5) // Fewer parties for clarity
  .map((p) => ({ name: p.shortName, value: p.seatsWon, color: p.color }));

// Vote share for pie
const voteShareData = mockParties
  .filter((p) => p.seatsWon > 10)
  .map((p) => ({ name: p.shortName, value: p.voteShare, color: p.color }));

// Historical trend
const historicalTrend = [
  { year: "2014", BJP: 282, INC: 44 },
  { year: "2019", BJP: 303, INC: 52 },
  { year: "2024", BJP: 240, INC: 99 },
];

// Alliance seats
const allianceData = [
  { name: "NDA", value: 292, color: "#FF6B35" },
  { name: "INDIA", value: 234, color: "#19AAED" },
  { name: "Others", value: 17, color: "#9CA3AF" },
];

export default function DashboardPage() {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<"outcome" | "historical" | "table">("outcome");

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setLastUpdate(new Date());
      setRefreshing(false);
    }, 1000);
  };

  const election = mockElections[0]; // 2024

  return (
    <div className="min-h-screen bg-grid pb-20">
      {/* ===================== HEADER ===================== */}
      <div className="border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <LayoutDashboard className="w-5 h-5 text-indigo-400" />
                <h1 className="text-xl font-bold tracking-tight">Lok Sabha 2024 Results</h1>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Updates
                </span>
                <span className="opacity-40">|</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {lastUpdate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
               <button
                onClick={handleRefresh}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-xs font-medium text-slate-300 hover:text-white transition-all",
                  refreshing && "opacity-50"
                )}
              >
                <RefreshCw className={cn("w-3 h-3", refreshing && "animate-spin")} />
                {refreshing ? "Refreshing..." : "Refresh Data"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* ===================== AI STORY SECTION (TOP PRIORITY) ===================== */}
        <section className="mb-10">
          <GlassCard glowColor="purple" className="relative overflow-hidden border-indigo-500/20">
             <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
               <Sparkles className="w-32 h-32" />
             </div>
             <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">AI Quick Summary</h2>
                <p className="text-xs text-slate-400">Essential takeaways in simple English</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-4">
                <p className="text-base text-slate-200 leading-relaxed">
                  The <span className="text-orange-400 font-semibold">NDA alliance</span> has secured a majority with <span className="text-white font-bold">292 seats</span>, crossing the 272-mark. However, this is a significant shift from 2019, as the <span className="text-sky-400 font-semibold">INDIA alliance</span> made a strong comeback with <span className="text-white font-bold">234 seats</span>.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    INC grew by <span className="text-white font-bold">+47 seats</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
                    <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                    BJP dropped by <span className="text-white font-bold">-63 seats</span>
                  </div>
                </div>
              </div>
              <div className="bg-indigo-500/5 rounded-2xl p-4 border border-indigo-500/10">
                <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">Key Sentiment</h4>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  "A resurgence of a strong opposition has changed the parliamentary dynamic, moving back towards a coalition-style government."
                </p>
              </div>
            </div>
          </GlassCard>
        </section>

        {/* ===================== BIG STATS SECTION ===================== */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="glass-card p-6 rounded-3xl border-white/5 flex flex-col justify-between h-40 group hover:border-indigo-500/30 transition-all duration-300">
             <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-indigo-400" />
                </div>
                <Info className="w-4 h-4 text-slate-600 cursor-help" />
             </div>
             <div>
               <p className="text-sm text-slate-500 font-medium">Total Seats</p>
               <h3 className="text-4xl font-bold text-white">543</h3>
             </div>
          </div>
          
          <div className="glass-card p-6 rounded-3xl border-white/5 flex flex-col justify-between h-40 group hover:border-cyan-500/30 transition-all duration-300">
             <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 font-bold">-1.6% vs 2019</span>
             </div>
             <div>
               <p className="text-sm text-slate-500 font-medium">Voter Turnout</p>
               <h3 className="text-4xl font-bold text-white">65.8<span className="text-lg font-medium text-slate-500">%</span></h3>
             </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border-white/5 flex flex-col justify-between h-40 group hover:border-emerald-500/30 transition-all duration-300">
             <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-emerald-400" />
                </div>
             </div>
             <div>
               <p className="text-sm text-slate-500 font-medium">Total Voters</p>
               <h3 className="text-4xl font-bold text-white">968<span className="text-lg font-medium text-slate-500">M</span></h3>
             </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border-white/5 flex flex-col justify-between h-40 group hover:border-purple-500/30 transition-all duration-300">
             <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-purple-400" />
                </div>
             </div>
             <div>
               <p className="text-sm text-slate-500 font-medium">Progress</p>
               <h3 className="text-4xl font-bold text-white">100<span className="text-lg font-medium text-slate-500">%</span></h3>
               <p className="text-[10px] text-slate-500 mt-1">All results declared</p>
             </div>
          </div>
        </section>

        {/* ===================== TABBED CONTENT AREA ===================== */}
        <section>
          {/* Tab Switches */}
          <div className="flex p-1.5 rounded-2xl glass-strong border border-white/5 max-w-md mx-auto mb-10">
            <button
              onClick={() => setActiveTab("outcome")}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200",
                activeTab === "outcome" ? "bg-indigo-500 text-white shadow-lg" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <PieChart className="w-4 h-4" />
              Outcome
            </button>
            <button
              onClick={() => setActiveTab("historical")}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200",
                activeTab === "historical" ? "bg-indigo-500 text-white shadow-lg" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <History className="w-4 h-4" />
              Trends
            </button>
            <button
              onClick={() => setActiveTab("table")}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200",
                activeTab === "table" ? "bg-indigo-500 text-white shadow-lg" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <BarChart3 className="w-4 h-4" />
              Parties
            </button>
          </div>

          <div className="min-h-[400px]">
            {activeTab === "outcome" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grid lg:grid-cols-2 gap-8"
              >
                <GlassCard>
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-indigo-400" />
                    Seats Won by Alliances
                  </h3>
                  <div className="flex flex-col items-center">
                    <AnimatedPieChart
                      data={allianceData}
                      height={300}
                      innerRadius={70}
                      outerRadius={110}
                    />
                    <div className="grid grid-cols-3 gap-6 w-full mt-8">
                      {allianceData.map((a) => (
                        <div key={a.name} className="text-center">
                          <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: a.color }} />
                          <p className="text-sm font-bold text-white">{a.value}</p>
                          <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{a.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>

                <GlassCard>
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-indigo-400" />
                    Top 5 Parties
                  </h3>
                  <div className="h-[340px]">
                    <AnimatedBarChart data={seatData} height={340} />
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {activeTab === "historical" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid lg:grid-cols-2 gap-8"
              >
                <GlassCard>
                   <h3 className="text-lg font-bold mb-2">Historical Seat Shift</h3>
                   <p className="text-sm text-slate-500 mb-8">How the big two performed over a decade</p>
                   <AnimatedLineChart
                    data={historicalTrend}
                    lines={[
                      { key: "BJP", color: "#FF6B35", name: "BJP" },
                      { key: "INC", color: "#19AAED", name: "INC" },
                    ]}
                    xKey="year"
                    height={300}
                  />
                </GlassCard>
                
                <GlassCard>
                  <h3 className="text-lg font-bold mb-6">Vote Share Distribution</h3>
                  <div className="flex flex-col items-center">
                    <AnimatedPieChart
                      data={voteShareData}
                      height={280}
                      innerRadius={60}
                      outerRadius={100}
                    />
                    <p className="text-center text-xs text-slate-500 mt-6 px-10">
                      Shows the percentage of total votes polled by major political parties across the country.
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {activeTab === "table" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <GlassCard className="p-0 overflow-hidden">
                  <div className="p-6 border-b border-white/5">
                    <h3 className="text-lg font-bold">Party Wise Performance</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-slate-500 bg-white/3">
                          <th className="px-6 py-4 font-medium uppercase tracking-wider text-[10px]">Party</th>
                          <th className="px-6 py-4 font-medium text-center uppercase tracking-wider text-[10px]">Seats Won</th>
                          <th className="px-6 py-4 font-medium text-center uppercase tracking-wider text-[10px]">Vote %</th>
                          <th className="px-6 py-4 font-medium text-center uppercase tracking-wider text-[10px]">Change</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {mockParties.filter(p => p.id !== "others").sort((a, b) => b.seatsWon - a.seatsWon).slice(0, 10).map((party) => {
                          const prev2019: Record<string, number> = { bjp: 303, inc: 52, sp: 5, tmc: 22, dmk: 24 };
                          const change = prev2019[party.id] ? party.seatsWon - prev2019[party.id] : null;
                          return (
                            <tr key={party.id} className="hover:bg-white/3 transition-colors">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-2 h-8 rounded-full" style={{ backgroundColor: party.color }} />
                                  <div>
                                    <p className="text-slate-200 font-bold">{party.shortName}</p>
                                    <p className="text-[10px] text-slate-500">{party.allianceName || "Independent"}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-center">
                                <span className="text-xl font-bold text-white">{party.seatsWon}</span>
                              </td>
                              <td className="px-6 py-4 text-center">
                                <span className="text-slate-300 font-medium">{party.voteShare}%</span>
                              </td>
                              <td className="px-6 py-4 text-center">
                                {change !== null ? (
                                  <span className={cn(
                                    "inline-flex items-center gap-0.5 text-xs font-bold px-2 py-1 rounded-full",
                                    change > 0 ? "text-emerald-400 bg-emerald-500/10" : change < 0 ? "text-red-400 bg-red-500/10" : "text-slate-400 bg-white/5"
                                  )}>
                                    {change > 0 ? "+" : ""}{change}
                                  </span>
                                ) : (
                                  <span className="text-slate-600 text-xs">—</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  <div className="p-4 bg-white/3 text-center">
                    <Link href="/dashboard" className="text-xs text-indigo-400 hover:underline font-bold uppercase tracking-widest">
                      View Full Detailed Data
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </div>
        </section>

        {/* ===================== BOTTOM HIGHLIGHTS ===================== */}
        <section className="mt-12 grid md:grid-cols-2 gap-8">
           <div className="glass-card p-8 rounded-3xl border-white/5 relative group cursor-pointer overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 group-hover:opacity-10 transition-all duration-500">
                <MapPin className="w-32 h-32" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Constituency Look-up</h3>
              <p className="text-slate-400 mb-6 max-w-xs">
                Check who won and lost in your specific area with our detailed search tool.
              </p>
              <Link href="/constituency" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all">
                Search Area
                <ArrowRight className="w-4 h-4" />
              </Link>
           </div>
           
           <div className="glass-card p-8 rounded-3xl border-white/5 relative group cursor-pointer overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 group-hover:opacity-10 transition-all duration-500">
                <Users className="w-32 h-32" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Candidate Tracker</h3>
              <p className="text-slate-400 mb-6 max-w-xs">
                Deep dive into candidate records, wealth assets, and criminal case history.
              </p>
              <Link href="/candidates" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all">
                Explore Candidates
                <ArrowRight className="w-4 h-4" />
              </Link>
           </div>
        </section>
      </div>
    </div>
  );
}

function ArrowRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}
