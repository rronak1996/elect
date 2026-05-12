"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, LucideIcon } from "lucide-react";
import { cn, formatNumber } from "@/lib/utils";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  trend?: number;
  icon?: LucideIcon;
  color?: "indigo" | "cyan" | "purple" | "emerald" | "orange";
  delay?: number;
  format?: "number" | "compact" | "percent";
}

const colorMap = {
  indigo: { bg: "bg-indigo-500/10", text: "text-indigo-400", icon: "text-indigo-500" },
  cyan: { bg: "bg-cyan-500/10", text: "text-cyan-400", icon: "text-cyan-500" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-400", icon: "text-purple-500" },
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-400", icon: "text-emerald-500" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-400", icon: "text-orange-500" },
};

export default function StatCard({
  label,
  value,
  suffix = "",
  prefix = "",
  trend,
  icon: Icon,
  color = "indigo",
  delay = 0,
  format = "number",
}: StatCardProps) {
  const animatedValue = useAnimatedCounter(value, 2000, true);
  const colors = colorMap[color];

  const displayValue = () => {
    if (format === "compact") return formatNumber(animatedValue);
    if (format === "percent") return `${animatedValue}%`;
    return animatedValue.toLocaleString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-5 rounded-2xl group"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm text-slate-400 font-medium">{label}</span>
        {Icon && (
          <div className={cn("p-2 rounded-xl", colors.bg)}>
            <Icon className={cn("w-4 h-4", colors.icon)} />
          </div>
        )}
      </div>
      <div className="flex items-end gap-2">
        <span className={cn("text-3xl font-bold tracking-tight", colors.text)}>
          {prefix}{displayValue()}{suffix}
        </span>
        {trend !== undefined && (
          <div
            className={cn(
              "flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-md mb-1",
              trend > 0 ? "text-emerald-400 bg-emerald-500/10" :
              trend < 0 ? "text-red-400 bg-red-500/10" :
              "text-slate-400 bg-slate-500/10"
            )}
          >
            {trend > 0 ? <TrendingUp className="w-3 h-3" /> :
             trend < 0 ? <TrendingDown className="w-3 h-3" /> :
             <Minus className="w-3 h-3" />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
    </motion.div>
  );
}
