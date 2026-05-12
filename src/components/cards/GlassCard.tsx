"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "indigo" | "cyan" | "purple" | "emerald";
  hover?: boolean;
  delay?: number;
}

export default function GlassCard({
  children,
  className,
  glowColor,
  hover = true,
  delay = 0,
}: GlassCardProps) {
  const glowMap = {
    indigo: "hover:shadow-indigo-500/10",
    cyan: "hover:shadow-cyan-500/10",
    purple: "hover:shadow-purple-500/10",
    emerald: "hover:shadow-emerald-500/10",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "glass-card p-6 rounded-2xl",
        hover && "cursor-pointer",
        glowColor && glowMap[glowColor],
        className
      )}
    >
      {children}
    </motion.div>
  );
}
