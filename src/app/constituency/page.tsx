"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Search, TrendingUp, Users, Filter } from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import { mockConstituencies } from "@/data/mock-constituencies";
import { useState } from "react";
import { cn, formatNumber } from "@/lib/utils";
import { PARTY_COLORS } from "@/lib/constants";

export default function ConstituencyListPage() {
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("all");

  const states = [...new Set(mockConstituencies.map((c) => c.state))];
  const filtered = mockConstituencies.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.state.toLowerCase().includes(search.toLowerCase());
    const matchState = stateFilter === "all" || c.state === stateFilter;
    return matchSearch && matchState;
  });

  return (
    <div className="min-h-screen bg-grid">
      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold">Constituency Intelligence</h1>
          </div>
          <p className="text-slate-400">Explore detailed analytics for every constituency across India.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search constituencies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl glass text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="pl-10 pr-8 py-2.5 rounded-xl glass text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-transparent appearance-none"
            >
              <option value="all" className="bg-slate-900">All States</option>
              {states.map((s) => (
                <option key={s} value={s} className="bg-slate-900">{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((c, i) => {
            const partyKey = c.winningParty?.toLowerCase().replace(/[()]/g, "").replace(/\s+/g, "") || "others";
            const partyColor = PARTY_COLORS[partyKey]?.primary || PARTY_COLORS.others.primary;
            return (
              <Link key={c.id} href={`/constituency/${c.id}`}>
                <GlassCard delay={i * 0.05} className="h-full">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-100">{c.name}</h3>
                      <p className="text-sm text-slate-400">{c.state}</p>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-lg text-xs font-bold"
                      style={{ backgroundColor: partyColor + "20", color: partyColor }}
                    >
                      {c.winningParty}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    <div className="text-center">
                      <p className="text-xs text-slate-500">Turnout</p>
                      <p className="text-sm font-semibold text-cyan-400">{c.turnoutPercentage}%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-slate-500">Voters</p>
                      <p className="text-sm font-semibold text-slate-200">{formatNumber(c.totalVoters)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-slate-500">Margin</p>
                      <p className="text-sm font-semibold text-emerald-400">{formatNumber(c.winningMargin || 0)}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5">
                    <p className="text-xs text-slate-400">
                      Winner: <span className="text-slate-200 font-medium">{c.winningCandidate}</span>
                    </p>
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
