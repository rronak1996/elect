import Link from "next/link";
import { Sparkles, Link as LinkIcon, Mail, Globe } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

export default function Footer() {
  const links = {
    Platform: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Election Map", href: "/election-map" },
      { label: "AI Assistant", href: "/ai-assistant" },
      { label: "Fact Check", href: "/misinformation" },
    ],
    Analysis: [
      { label: "Constituencies", href: "/constituency" },
      { label: "Candidates", href: "/candidates" },
      { label: "Manifesto", href: "/manifesto" },
      { label: "Speech Analyzer", href: "/speech-analyzer" },
    ],
    Resources: [
      { label: "About", href: "#" },
      { label: "API Docs", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  };

  return (
    <footer className="border-t border-white/5 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text">{APP_NAME}</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Transforming election data into public intelligence with AI-powered insights.
            </p>
            <div className="flex gap-3">
              {[LinkIcon, Globe, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-slate-200 mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-slate-400 hover:text-indigo-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {APP_NAME}. Built for public intelligence.
          </p>
          <p className="text-xs text-slate-500">
            AI-powered • Open Source • Neutral
          </p>
        </div>
      </div>
    </footer>
  );
}
