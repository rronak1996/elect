"use client";

import { useState } from "react";
import { Settings, Users, FileText, ShieldCheck, Database, BarChart3 } from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import StatCard from "@/components/cards/StatCard";

const tabs = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "users", label: "Users", icon: Users },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "misinfo", label: "Moderation", icon: ShieldCheck },
];

const mockUsers = [
  { id: 1, name: "Admin User", email: "admin@civiclens.ai", role: "admin", joined: "2024-01-15" },
  { id: 2, name: "Journalist", email: "press@news.com", role: "analyst", joined: "2024-03-22" },
  { id: 3, name: "Researcher", email: "research@uni.edu", role: "user", joined: "2024-06-10" },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-grid">
      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-500 to-zinc-500 flex items-center justify-center"><Settings className="w-5 h-5 text-white" /></div>
            <h1 className="text-2xl font-bold">Admin Panel</h1>
          </div>
          <p className="text-slate-400">Manage data, users, and platform moderation.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === t.id ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30" : "glass text-slate-400 hover:text-slate-200"}`}>
              <t.icon className="w-4 h-4" />{t.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard label="Total Users" value={1250} icon={Users} color="indigo" format="compact" />
              <StatCard label="Reports Filed" value={342} icon={FileText} color="cyan" />
              <StatCard label="Data Points" value={2450000} icon={Database} color="emerald" format="compact" />
              <StatCard label="Misinfo Flagged" value={89} icon={ShieldCheck} color="purple" />
            </div>
            <GlassCard><h3 className="text-lg font-semibold mb-4">Platform Status</h3><p className="text-sm text-slate-300">All systems operational. Last data sync: {new Date().toLocaleString()}</p></GlassCard>
          </>
        )}

        {activeTab === "users" && (
          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">User Management</h3>
            <table className="w-full text-sm">
              <thead><tr className="text-left text-slate-500 border-b border-white/5"><th className="pb-3">Name</th><th className="pb-3">Email</th><th className="pb-3">Role</th><th className="pb-3">Joined</th></tr></thead>
              <tbody>{mockUsers.map(u => (
                <tr key={u.id} className="border-b border-white/3"><td className="py-3 text-slate-200">{u.name}</td><td className="py-3 text-slate-400">{u.email}</td><td className="py-3"><span className="px-2 py-0.5 rounded text-xs font-bold text-indigo-400 bg-indigo-500/10">{u.role}</span></td><td className="py-3 text-slate-400">{u.joined}</td></tr>
              ))}</tbody>
            </table>
          </GlassCard>
        )}

        {activeTab === "reports" && (
          <GlassCard><h3 className="text-lg font-semibold mb-4">Reports Queue</h3><p className="text-sm text-slate-400">No pending reports. All reports have been reviewed.</p></GlassCard>
        )}

        {activeTab === "misinfo" && (
          <GlassCard><h3 className="text-lg font-semibold mb-4">Content Moderation</h3><p className="text-sm text-slate-400">89 flagged items pending review. Automated system has resolved 253 reports this month.</p></GlassCard>
        )}
      </div>
    </div>
  );
}
