"use client";

import { use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  MapPin, ArrowLeft, TrendingUp, Users, BarChart3,
  Sparkles, Calendar, Award, PieChart,
} from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import StatCard from "@/components/cards/StatCard";
import AnimatedBarChart from "@/components/charts/AnimatedBarChart";
import AnimatedLineChart from "@/components/charts/AnimatedLineChart";
import AnimatedPieChart from "@/components/charts/AnimatedPieChart";
import { mockConstituencies } from "@/data/mock-constituencies";
import { formatNumber, formatCurrency } from "@/lib/utils";

export default function ConstituencyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const constituency = mockConstituencies.find((c) => c.id === id);

  if (!constituency) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Constituency not found</h2>
          <Link href="/constituency" className="text-indigo-400 hover:underline">← Back to list</Link>
        </div>
      </div>
    );
  }

  const c = constituency;
  const turnoutTrend = c.historicalData.map((h) => ({
    year: h.year.toString(),
    Turnout: h.turnout,
    Margin: Math.round(h.margin / 1000),
  }));

  const voteHistory = c.historicalData.map((h) => ({
    name: h.year.toString(),
    value: h.votes,
    color: h.party === "BJP" ? "#FF6B35" : h.party === "INC" ? "#19AAED" : "#a855f7",
  }));

  const demographicData = c.demographics
    ? [
        { name: "Urban", value: c.demographics.urbanRural.urban, color: "#6366f1" },
        { name: "Rural", value: c.demographics.urbanRural.rural, color: "#10b981" },
      ]
    : [];

  return (
    <div className="min-h-screen bg-grid">
      {/* Header */}
      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/constituency" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-indigo-400 mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to constituencies
          </Link>
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-2xl font-bold">{c.name}</h1>
              </div>
              <p className="text-slate-400">{c.state} • {c.type.toUpperCase()} constituency</p>
            </div>
            <div className="glass px-4 py-2 rounded-xl text-sm">
              <span className="text-slate-400">Winner: </span>
              <span className="text-slate-100 font-semibold">{c.winningCandidate}</span>
              <span className="text-slate-400"> ({c.winningParty})</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Voters" value={c.totalVoters} icon={Users} color="indigo" format="compact" />
          <StatCard label="Turnout" value={c.turnoutPercentage} suffix="%" icon={TrendingUp} color="cyan" />
          <StatCard label="Winning Margin" value={c.winningMargin || 0} icon={Award} color="emerald" format="compact" />
          <StatCard label="Elections Tracked" value={c.historicalData.length} icon={Calendar} color="purple" />
        </div>

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">Historical Vote Counts</h3>
            <AnimatedBarChart data={voteHistory} height={300} />
          </GlassCard>
          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">Turnout & Margin Trend</h3>
            <AnimatedLineChart
              data={turnoutTrend}
              lines={[
                { key: "Turnout", color: "#06b6d4", name: "Turnout %" },
                { key: "Margin", color: "#a855f7", name: "Margin (K)" },
              ]}
              xKey="year"
              height={300}
            />
          </GlassCard>
        </div>

        {/* Historical Winners + Demographics */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Historical timeline */}
          <GlassCard className="lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Election History</h3>
            <div className="space-y-4">
              {c.historicalData.map((h, i) => (
                <motion.div
                  key={h.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/3 hover:bg-white/5 transition-colors"
                >
                  <div className="w-16 h-16 rounded-xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-lg font-bold text-indigo-400">{h.year}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-200 font-semibold truncate">{h.winner}</p>
                    <p className="text-sm text-slate-400">{h.party}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-semibold text-slate-200">{formatNumber(h.votes)} votes</p>
                    <p className="text-xs text-emerald-400">Margin: {formatNumber(h.margin)}</p>
                  </div>
                  <div className="text-right flex-shrink-0 hidden sm:block">
                    <p className="text-xs text-slate-500">Turnout</p>
                    <p className="text-sm font-semibold text-cyan-400">{h.turnout}%</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          {/* Demographics */}
          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">Demographics</h3>
            {c.demographics && (
              <>
                <AnimatedPieChart data={demographicData} height={200} innerRadius={40} outerRadius={70} />
                <div className="mt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Literacy Rate</span>
                    <span className="text-slate-200 font-medium">{c.demographics.literacy}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Population</span>
                    <span className="text-slate-200 font-medium">{formatNumber(c.demographics.population)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Avg Income</span>
                    <span className="text-slate-200 font-medium">{formatCurrency(c.demographics.avgIncome)}</span>
                  </div>
                </div>
              </>
            )}
            {c.issues && (
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-slate-300 mb-2">Key Issues</h4>
                <div className="flex flex-wrap gap-2">
                  {c.issues.map((issue) => (
                    <span key={issue} className="px-2.5 py-1 rounded-lg glass text-xs text-slate-300">{issue}</span>
                  ))}
                </div>
              </div>
            )}
          </GlassCard>
        </div>

        {/* AI Summary */}
        <GlassCard glowColor="purple">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-semibold">AI Constituency Summary</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            <strong className="text-indigo-400">{c.name}</strong> in {c.state} has been a{" "}
            {c.historicalData.every((h) => h.party === c.historicalData[0].party)
              ? `stronghold of ${c.historicalData[0].party}`
              : "competitive constituency"}{" "}
            with a 2024 turnout of <strong className="text-cyan-400">{c.turnoutPercentage}%</strong>.
            The winning margin of <strong className="text-emerald-400">{formatNumber(c.winningMargin || 0)}</strong> votes
            indicates a {(c.winningMargin || 0) > 200000 ? "safe" : (c.winningMargin || 0) > 50000 ? "comfortable" : "competitive"} victory.
            {c.demographics && ` The constituency is ${c.demographics.urbanRural.urban > 60 ? "primarily urban" : c.demographics.urbanRural.rural > 60 ? "primarily rural" : "mixed urban-rural"} with a literacy rate of ${c.demographics.literacy}%.`}
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
