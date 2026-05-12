import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "CivicLens AI — Indian Election Intelligence Platform",
  description:
    "AI-powered election intelligence platform transforming complex Indian political data into simple, visual, and trustworthy public insights.",
  keywords: ["election", "AI", "intelligence", "dashboard", "India", "voting", "analytics", "Lok Sabha"],
  openGraph: {
    title: "CivicLens AI — Indian Election Intelligence Platform",
    description: "Transforming Indian Election Data Into Public Intelligence",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen pt-16">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
