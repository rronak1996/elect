import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 10000000) return (num / 10000000).toFixed(1) + " Cr";
  if (num >= 100000) return (num / 100000).toFixed(1) + " L";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
}

export function formatCurrency(amount: number): string {
  if (amount >= 10000000) return "₹" + (amount / 10000000).toFixed(2) + " Cr";
  if (amount >= 100000) return "₹" + (amount / 100000).toFixed(2) + " L";
  return "₹" + amount.toLocaleString("en-IN");
}

export function getPartyColor(partyId: string): string {
  const colors: Record<string, string> = {
    bjp: "#FF6B35",
    inc: "#19AAED",
    aap: "#0066B3",
    tmc: "#2AA83A",
    dmk: "#E30613",
    sp: "#FF0000",
    bsp: "#0000FF",
    ncp: "#004B87",
    ss: "#FF6600",
    jdu: "#008000",
    others: "#9CA3AF",
  };
  return colors[partyId] || colors.others;
}

export function calculateSwing(current: number, previous: number): number {
  return parseFloat((current - previous).toFixed(1));
}

export function getTimeAgo(date: string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function truncate(str: string, length: number): string {
  return str.length > length ? str.substring(0, length) + "..." : str;
}
