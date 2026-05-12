"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  LayoutDashboard, Map, Users, ShieldCheck, Bot, Mic,
  FileText, Puzzle, ArrowRight, Sparkles, TrendingUp,
  Eye, Zap, Globe, BarChart3, ChevronRight, CheckCircle2
} from "lucide-react";
import GlassCard from "@/components/cards/GlassCard";
import StatCard from "@/components/cards/StatCard";
import AnimatedBarChart from "@/components/charts/AnimatedBarChart";
import Footer from "@/components/layout/Footer";
import { liveStats } from "@/data/mock-elections";
import { mockParties } from "@/data/mock-parties";
import { ANIMATION_VARIANTS } from "@/lib/constants";

export default function LandingPage() {
  return (
    <div className="relative bg-black min-h-screen text-white overflow-hidden">
      
      {/* ===================== PREMIUM BACKGROUND ===================== */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* ===================== HERO SECTION ===================== */}
      <section className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 mb-8"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold tracking-widest uppercase text-slate-400">
              India&apos;s #1 Election AI Platform
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-8xl font-black tracking-tight leading-[0.9] mb-8"
          >
            Understand <br />
            <span className="gradient-text">Indian Elections</span> <br />
            Like Never Before.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            We use AI to turn complex political data into simple stories. 
            Know your candidates, track live results, and spot misinformation instantly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-white text-black font-black text-lg hover:bg-indigo-500 hover:text-white transition-all duration-300 shadow-xl shadow-white/5"
            >
              See Live Results
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/ai-assistant"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl glass border-white/10 text-white font-bold text-lg hover:bg-white/5 transition-all"
            >
              Ask Gemini AI
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===================== THREE SIMPLE PILLARS ===================== */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <GlassCard className="p-8 group hover:border-indigo-500/50 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6">
                <LayoutDashboard className="w-7 h-7 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Simple Results</h3>
              <p className="text-slate-400 leading-relaxed">
                No more confusing tables. Get the big picture with beautiful charts and AI summaries of who is winning and why.
              </p>
            </GlassCard>

            <GlassCard className="p-8 group hover:border-purple-500/50 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Know Your Candidate</h3>
              <p className="text-slate-400 leading-relaxed">
                See wealth, education, and criminal records for any candidate in India. Knowledge is the ultimate voter power.
              </p>
            </GlassCard>

            <GlassCard className="p-8 group hover:border-emerald-500/50 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Trust Verified</h3>
              <p className="text-slate-400 leading-relaxed">
                Our AI fact-checks political claims and manifestos in real-time so you don&apos;t get fooled by misinformation.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* ===================== FEATURE HIGHLIGHT — AI ASSISTANT ===================== */}
      <section className="relative z-10 py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                Your Personal <br />
                <span className="gradient-text">Election Expert.</span>
              </h2>
              <div className="space-y-6 mb-10">
                {[
                  "Ask about seat shares in your state",
                  "Compare candidate backgrounds instantly",
                  "Understand complex policy manifestos",
                  "Get neutral, data-backed answers"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-lg text-slate-300">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <Link
                href="/ai-assistant"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20"
              >
                Start Chatting with AI
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-indigo-500/10 rounded-[40px] blur-2xl" />
              <GlassCard className="relative p-6 border-white/5 shadow-2xl">
                <div className="flex items-center gap-3 mb-6 p-3 rounded-2xl bg-white/5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">CivicLens AI Assistant</p>
                    <p className="text-[10px] text-emerald-400 uppercase tracking-widest">Always Online</p>
                  </div>
                </div>
                <div className="space-y-4">
                   <div className="flex justify-end">
                      <div className="bg-indigo-600/30 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%] text-sm">
                        Who is leading in Varanasi?
                      </div>
                   </div>
                   <div className="flex justify-start">
                      <div className="bg-white/5 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] text-sm leading-relaxed border border-white/10">
                         Currently, <strong className="text-white">Narendra Modi (BJP)</strong> is leading in Varanasi with a margin of over 1.5 Lakh votes. The turnout in this constituency was 59.1%.
                      </div>
                   </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== STATS BAR ===================== */}
      <section className="relative z-10 py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              <div>
                <p className="text-4xl md:text-6xl font-black mb-2">543</p>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Constituencies</p>
              </div>
              <div>
                <p className="text-4xl md:text-6xl font-black mb-2">968M</p>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Total Voters</p>
              </div>
              <div>
                <p className="text-4xl md:text-6xl font-black mb-2">15K+</p>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Candidates</p>
              </div>
              <div>
                <p className="text-4xl md:text-6xl font-black mb-2">100%</p>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Transparency</p>
              </div>
           </div>
        </div>
      </section>

      {/* ===================== FINAL CTA ===================== */}
      <section className="relative z-10 py-40 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-10 leading-[0.9]">
            Become an <br />
            <span className="gradient-text">Informed Citizen</span> <br />
            Today.
          </h2>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-3 px-12 py-6 rounded-full bg-white text-black font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-white/10"
          >
            Open Live Dashboard
            <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
