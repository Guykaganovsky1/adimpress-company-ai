import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Adimpress AI — The AI-First Marketing Agency",
  description: "We built 21 specialized AI agents to deliver marketing at machine speed. Learn about our approach and why we're different.",
};

const stats = [
  { v: "21", l: "AI Agents" },
  { v: "3+", l: "Years Building" },
  { v: "50+", l: "Projects" },
  { v: "98%", l: "Retention" },
];

const approach = [
  { icon: "🎯", title: "Specialists, Not Generalists", desc: "Most agencies hire generalists who do a bit of everything. We built specialists that do ONE thing perfectly — 21 agents, each an expert in SEO, content, paid ads, web dev, or analytics." },
  { icon: "📊", title: "Results, Not Hours", desc: "Traditional agencies bill 40 hours and deliver 10. We measure by outcomes: traffic growth, lead volume, ROAS improvement. You pay for results, not activity." },
  { icon: "⚡", title: "72-Hour Deploy", desc: "Most agencies take weeks to brief. We deploy your first AI-generated deliverable within 72 hours of kickoff. No months-long discovery phases." },
];

export default function AboutPage() {
  return (
    <div className="bg-[#050505] pt-24 pb-20">
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">About Adimpress</span>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mt-4 mb-6 leading-tight">
            We Built the Marketing Agency
            <br />We&apos;d Always Wanted.
          </h1>
          <p className="text-lg text-white/50 leading-relaxed max-w-2xl mx-auto">
            Traditional agencies are too slow, too expensive, too generic. We spent 3 years building 21 specialized AI agents that deliver marketing at machine speed — for a fraction of what agencies charge.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.l} className="text-center card p-6">
                <div className="text-4xl font-black italic gradient-text">{s.v}</div>
                <div className="text-white/40 text-xs mt-2 uppercase tracking-widest">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 py-20">
        <div className="max-w-4xl mx-auto card p-10">
          <h2 className="text-2xl font-black mb-6">Our Story</h2>
          <div className="space-y-4 text-white/50 leading-relaxed">
            <p>
              We started Adimpress because we were tired of agencies that promised the world and delivered mediocrity. As founders and growth operators, we&apos;d worked with dozens of agencies — the retainer traps, the 6-week discovery phases, the monthly PDFs that told us what we already knew.
            </p>
            <p>
              So we did something different. We spent 3 years building 21 specialized AI agents — each one trained on a specific marketing domain, each one capable of executing at 10x human speed. Not AI tools. Not chatbots. Real agents that can research, create, optimize, and report — autonomously.
            </p>
            <p>
              Today we run campaigns for SaaS companies, fintech startups, and eCommerce brands — from our base in Koh Phangan, Thailand. And we deliver in days what used to take agencies months.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12">Our Approach</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {approach.map((a) => (
              <div key={a.title} className="card p-8 text-center">
                <div className="text-5xl mb-6">{a.icon}</div>
                <h3 className="text-xl font-black uppercase mb-4">{a.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 mt-20">
        <div className="max-w-4xl mx-auto card flex flex-col sm:flex-row items-center gap-6 p-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F27D26] to-[#ff8c3a] flex items-center justify-center text-3xl font-black text-white shrink-0">
            G
          </div>
          <div>
            <h3 className="text-xl font-black">Guy Kaganovsky</h3>
            <p className="text-[#F27D26] text-sm font-bold uppercase tracking-widest mb-3">Founder, Adimpress AI</p>
            <p className="text-white/50 text-sm leading-relaxed">
              Building the marketing agency I always wanted to work with. AI-first, results-obsessed, based in Koh Phangan, Thailand.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 mt-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-4">Ready to work with an AI-first agency?</h2>
          <p className="text-white/50 mb-8">Tell us what you&apos;re building. We&apos;ll show you exactly how our agent team will accelerate it.</p>
          <Link href="/contact"
            className="inline-flex items-center gap-3 bg-[#F27D26] px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#ff8c3a] transition-colors">
            Get in Touch →
          </Link>
        </div>
      </section>
    </div>
  );
}
