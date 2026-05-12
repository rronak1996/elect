"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft, Users, Award, GraduationCap, Briefcase,
  AlertTriangle, Sparkles, TrendingUp, TrendingDown,
  Minus, Heart, ThumbsUp, ThumbsDown,
} from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import StatCard from "@/components/cards/StatCard";
import AnimatedPieChart from "@/components/charts/AnimatedPieChart";
import AnimatedBarChart from "@/components/charts/AnimatedBarChart";
import { mockCandidates } from "@/data/mock-candidates";
import { formatCurrency, formatNumber, cn } from "@/lib/utils";
import { PARTY_COLORS } from "@/lib/constants";

export default function CandidateDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const candidate = mockCandidates.find((c) => c.id === id);

  if (!candidate) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Candidate not found</h2>
          <Link href="/candidates" className="text-indigo-400 hover:underline">← Back to candidates</Link>
        </div>
      </div>
    );
  }

  const c = candidate;
  const partyColor = PARTY_COLORS[c.partyId]?.primary || "#6366f1";

  const sentimentData = c.sentiment
    ? [
        { name: "Positive", value: c.sentiment.positive, color: "#10b981" },
        { name: "Negative", value: c.sentiment.negative, color: "#ef4444" },
        { name: "Neutral", value: c.sentiment.neutral, color: "#6366f1" },
      ]
    : [];

  const promiseData = c.promises.map((p, i) => ({
    name: p.length > 15 ? p.substring(0, 15) + "..." : p,
    value: Math.floor(Math.random() * 40) + 60,
    color: ["#6366f1", "#06b6d4", "#a855f7", "#10b981", "#f59e0b"][i % 5],
  }));

  return (
    <div className="min-h-screen bg-grid">
      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/candidates" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-indigo-400 mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to candidates
          </Link>
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold"
              style={{ backgroundColor: partyColor + "20", color: partyColor }}
            >
              {c.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-1">{c.name}</h1>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span
                  className="px-3 py-1 rounded-lg text-xs font-bold"
                  style={{ backgroundColor: partyColor + "20", color: partyColor }}
                >
                  {c.party}
                </span>
                <span className="text-slate-400">{c.constituency}</span>
                <span className={cn(
                  "px-2 py-0.5 rounded text-xs font-bold",
                  c.status === "won" ? "text-emerald-400 bg-emerald-500/10" : "text-red-400 bg-red-500/10"
                )}>
                  {c.status.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Trust Score" value={c.trustScore} suffix="/100" icon={Award} color="indigo" />
          <StatCard label="Votes Received" value={c.votes || 0} icon={ThumbsUp} color="cyan" format="compact" />
          <StatCard label="Total Assets" value={Math.round(c.assets / 10000000)} suffix=" Cr" prefix="₹" icon={Briefcase} color="emerald" />
          <StatCard label="Criminal Cases" value={c.criminalCases} icon={AlertTriangle} color={c.criminalCases > 0 ? "orange" : "purple"} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Profile Info */}
          <GlassCard className="lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Profile Details</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: GraduationCap, label: "Education", value: c.education },
                { icon: Briefcase, label: "Profession", value: c.profession },
                { icon: Users, label: "Age", value: `${c.age} years` },
                { icon: Award, label: "Previous Terms", value: c.previousTerms.toString() },
                { icon: Heart, label: "Vote Share", value: c.voteShare ? `${c.voteShare}%` : "N/A" },
                { icon: TrendingUp, label: "Sentiment", value: c.sentiment?.trending === "up" ? "↑ Rising" : c.sentiment?.trending === "down" ? "↓ Falling" : "→ Stable" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/3">
                  <div className="p-2 rounded-lg bg-indigo-500/10">
                    <item.icon className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase">{item.label}</p>
                    <p className="text-sm text-slate-200 font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Sentiment */}
          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">Public Sentiment</h3>
            {c.sentiment && (
              <>
                <AnimatedPieChart data={sentimentData} height={200} innerRadius={40} outerRadius={70} />
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Total Mentions</span>
                    <span className="text-slate-200 font-semibold">{formatNumber(c.sentiment.mentions)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Trend</span>
                    <span className={cn(
                      "flex items-center gap-1 font-semibold",
                      c.sentiment.trending === "up" ? "text-emerald-400" : c.sentiment.trending === "down" ? "text-red-400" : "text-slate-400"
                    )}>
                      {c.sentiment.trending === "up" ? <TrendingUp className="w-4 h-4" /> : c.sentiment.trending === "down" ? <TrendingDown className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                      {c.sentiment.trending.charAt(0).toUpperCase() + c.sentiment.trending.slice(1)}
                    </span>
                  </div>
                </div>
              </>
            )}
          </GlassCard>
        </div>

        {/* Promises + Trust */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">Key Promises</h3>
            <div className="space-y-3">
              {c.promises.map((promise, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/3">
                  <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-indigo-400">{i + 1}</span>
                  </div>
                  <p className="text-sm text-slate-300">{promise}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">Promise Feasibility Score</h3>
            <AnimatedBarChart data={promiseData} height={280} />
          </GlassCard>
        </div>

        {/* AI Summary */}
        <GlassCard glowColor="purple">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-semibold">AI Profile Summary</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            <strong className="text-indigo-400">{c.name}</strong> is a {c.age}-year-old {c.profession.toLowerCase()} representing{" "}
            <strong className="text-cyan-400">{c.constituency}</strong> for {c.party}. With {c.previousTerms} previous term(s) and
            a trust score of <strong className="text-emerald-400">{c.trustScore}/100</strong>, the candidate holds assets worth{" "}
            {formatCurrency(c.assets)}.
            {c.criminalCases === 0 ? " No criminal cases are registered." : ` ${c.criminalCases} criminal case(s) pending.`}
            {c.sentiment && ` Public sentiment is trending ${c.sentiment.trending} with ${formatNumber(c.sentiment.mentions)} social mentions.`}
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
