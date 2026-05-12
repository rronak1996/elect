// ============================================================
// CivicLens AI — App Constants
// ============================================================

export const APP_NAME = "CivicLens AI";
export const APP_TAGLINE = "Transforming Election Data Into Public Intelligence";
export const APP_DESCRIPTION = "AI-powered election intelligence platform that transforms complex Indian political data into simple, visual, and trustworthy insights.";

export const NAV_LINKS = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Election Map", href: "/election-map", icon: "Map" },
  { label: "Constituencies", href: "/constituency", icon: "MapPin" },
  { label: "Candidates", href: "/candidates", icon: "Users" },
  { label: "AI Assistant", href: "/ai-assistant", icon: "Bot" },
  { label: "Speech Analyzer", href: "/speech-analyzer", icon: "Mic" },
  { label: "Manifesto", href: "/manifesto", icon: "FileText" },
  { label: "Fact Check", href: "/misinformation", icon: "ShieldCheck" },
  { label: "Coalition Lab", href: "/coalition", icon: "Puzzle" },
] as const;

export const PARTY_COLORS: Record<string, { primary: string; gradient: string }> = {
  bjp: { primary: "#FF6B35", gradient: "from-orange-500 to-amber-500" },
  inc: { primary: "#19AAED", gradient: "from-sky-500 to-blue-500" },
  aap: { primary: "#0066B3", gradient: "from-blue-600 to-indigo-600" },
  tmc: { primary: "#2AA83A", gradient: "from-green-500 to-emerald-500" },
  dmk: { primary: "#E30613", gradient: "from-red-600 to-rose-500" },
  sp: { primary: "#FF0000", gradient: "from-red-500 to-red-600" },
  bsp: { primary: "#0000FF", gradient: "from-blue-700 to-blue-800" },
  ncp: { primary: "#004B87", gradient: "from-blue-800 to-indigo-800" },
  ss: { primary: "#FF6600", gradient: "from-orange-500 to-orange-600" },
  jdu: { primary: "#008000", gradient: "from-green-600 to-green-700" },
  others: { primary: "#9CA3AF", gradient: "from-gray-400 to-gray-500" },
};

export const INDIA_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh",
] as const;

export const ANIMATION_VARIANTS = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } },
  },
  slideUp: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  },
  slideLeft: {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  },
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  },
} as const;
