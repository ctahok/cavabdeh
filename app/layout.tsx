import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "cavabdeh — Autonomous Front Office & AI Telephony for UK Businesses",
  description:
    "24/7 AI front office that answers calls, books appointments, handles WhatsApp & SMS, and escalates to humans with full context.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="antialiased bg-[#090d16] text-[#f8fafc] min-h-screen selection:bg-cyan-500/20 selection:text-cyan-300">
        {children}
      </body>
    </html>
  );
}
