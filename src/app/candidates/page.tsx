"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Search, Filter, TrendingUp, TrendingDown, Minus, Award } from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import { mockCandidates } from "@/data/mock-candidates";
import { cn, formatNumber, formatCurrency } from "@/lib/utils";
import { PARTY_COLORS } from "@/lib/constants";

export default function CandidatesPage() {
  const [search, setSearch] = useState("");
  const [partyFilter, setPartyFilter] = useState("all");

  const parties = [...new Set(mockCandidates.map((c) => c.partyId))];
  const filtered = mockCandidates.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.constituency.toLowerCase().includes(search.toLowerCase());
    const matchParty = partyFilter === "all" || c.partyId === partyFilter;
    return matchSearch && matchParty;
  });

  return (
    <div className="min-h-screen bg-grid">
      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold">Candidate Profiles</h1>
          </div>
          <p className="text-slate-400">Transparent candidate data including assets, records, and AI trust scores.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search candidates or constituencies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl glass text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>
          <select
            value={partyFilter}
            onChange={(e) => setPartyFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl glass text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-transparent appearance-none"
          >
            <option value="all" className="bg-slate-900">All Parties</option>
            {parties.map((p) => (
              <option key={p} value={p} className="bg-slate-900">{p.toUpperCase()}</option>
            ))}
          </select>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((cand, i) => {
            const partyColor = PARTY_COLORS[cand.partyId]?.primary || "#6366f1";
            const sentiment = cand.sentiment;
            return (
              <Link key={cand.id} href={`/candidates/${cand.id}`}>
                <GlassCard delay={i * 0.05} className="h-full">
                  {/* Avatar */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                      style={{ backgroundColor: partyColor + "30", color: partyColor }}
                    >
                      {cand.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-slate-100 truncate">{cand.name}</h3>
                      <p className="text-xs text-slate-400">{cand.constituency}</p>
                    </div>
                  </div>

                  {/* Party badge */}
                  <span
                    className="inline-flex px-2.5 py-1 rounded-lg text-xs font-bold mb-3"
                    style={{ backgroundColor: partyColor + "20", color: partyColor }}
                  >
                    {cand.party}
                  </span>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase">Trust Score</p>
                      <div className="flex items-center gap-1.5">
                        <div className="flex-1 bg-white/5 rounded-full h-1.5">
                          <div
                            className="h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500"
                            style={{ width: `${cand.trustScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-indigo-400">{cand.trustScore}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase">Assets</p>
                      <p className="text-xs font-semibold text-slate-200">{formatCurrency(cand.assets)}</p>
                    </div>
                  </div>

                  {/* Status + sentiment */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <span className={cn(
                      "text-xs font-bold px-2 py-0.5 rounded",
                      cand.status === "won" ? "text-emerald-400 bg-emerald-500/10" :
                      cand.status === "leading" ? "text-cyan-400 bg-cyan-500/10" :
                      "text-red-400 bg-red-500/10"
                    )}>
                      {cand.status.toUpperCase()}
                    </span>
                    {sentiment && (
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        {sentiment.trending === "up" ? <TrendingUp className="w-3 h-3 text-emerald-400" /> :
                         sentiment.trending === "down" ? <TrendingDown className="w-3 h-3 text-red-400" /> :
                         <Minus className="w-3 h-3" />}
                        {formatNumber(sentiment.mentions)} mentions
                      </div>
                    )}
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
