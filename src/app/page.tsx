"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Globe, Cpu, Search, Target, MessageSquare, Rocket, TrendingUp, Check, Zap, Heart, BarChart3 } from "lucide-react";

const services = [
  {
    num: "01",
    icon: <Globe className="w-8 h-8" />,
    title: "Websites & Apps",
    headline: "Built to Perform",
    desc: "Your website is your best salesperson. We build sites and apps that load fast, rank on Google, and turn visitors into paying customers.",
    tags: ["Web Design", "Development", "E-Commerce", "Landing Pages"],
  },
  {
    num: "02",
    icon: <Cpu className="w-8 h-8" />,
    title: "AI & Automation",
    headline: "That Works for Your Business",
    desc: "Stop spending hours on tasks a machine can do better. We build AI chatbots, automations, and intelligent tools that handle the busywork.",
    tags: ["AI Chatbots", "Automation", "Lead Qualification", "Workflows"],
  },
  {
    num: "03",
    icon: <Search className="w-8 h-8" />,
    title: "SEO & Content",
    headline: "Get Found on Page One",
    desc: "No fluff. Just rankings. Our SEO combines technical optimization with AI-powered content that earns citations and backlinks.",
    tags: ["Technical SEO", "Content Strategy", "Link Building", "Agentic SEO"],
  },
  {
    num: "04",
    icon: <Target className="w-8 h-8" />,
    title: "Paid Advertising",
    headline: "Ads That Pay for Themselves",
    desc: "We manage Google Ads and Meta campaigns that bring qualified leads at a price that makes sense. No vanity metrics.",
    tags: ["Google Ads", "Meta Ads", "PPC", "Conversion Tracking"],
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CMO, TechFlow",
    quote: "They built our entire content engine in a week. We went from 0 to 50,000 monthly visitors in 4 months.",
    initial: "S",
  },
  {
    name: "Marcus Reid",
    role: "Founder, DataPulse",
    quote: "Finally an agency that ships. Our Google Ads ROAS went from 1.2x to 4.7x in 60 days.",
    initial: "M",
  },
  {
    name: "Priya Sharma",
    role: "Head of Growth, NovaBrand",
    quote: "The AI agents caught a technical SEO issue that 3 human agencies missed. Paid dependency dropped 35%.",
    initial: "P",
  },
];

const faqs = [
  { q: "What is an AI marketing agency?", a: "An AI marketing agency deploys specialized AI agents that autonomously manage marketing channels — SEO, content, paid ads, and analytics — 24/7. Unlike traditional agencies, our AI agents act on real-time data without waiting for human direction." },
  { q: "How is an AI agency different from a traditional agency?", a: "Traditional agencies are limited by human bandwidth. An AI agency like Adimpress runs 21 specialized agents simultaneously, each dedicated to a specific channel. This means faster execution, real-time optimization, and costs up to 80% lower." },
  { q: "How fast can you start?", a: "Most clients see their first AI-generated deliverable within 72 hours of kickoff. We start with a focused scope, not a months-long discovery phase." },
  { q: "How much does marketing cost with Adimpress?", a: "SEO starts at $1,500/mo, paid ads from $2,000/mo, full-service from $5,000/mo. No bloated retainers. No hidden fees." },
  { q: "What's the minimum contract?", a: "Month-to-month on most services. No 12-month lock-ins. We earn your business every month through results, not contracts." },
];

const differentiators = [
  { icon: <Zap className="w-5 h-5" />, title: "No bloat", desc: "Sites load in under 2 seconds. No page builders, no unnecessary plugins." },
  { icon: <Cpu className="w-5 h-5" />, title: "AI-first", desc: "We use AI tools most agencies don't know exist — from design to SEO to copy." },
  { icon: <Heart className="w-5 h-5" />, title: "Human oversight", desc: "Every AI output reviewed by a senior team member before it touches your brand." },
  { icon: <BarChart3 className="w-5 h-5" />, title: "Measurable", desc: "You get dashboards and real data, not vague brand awareness reports." },
  { icon: <Check className="w-5 h-5" />, title: "Fixed pricing", desc: "No surprise invoices. Scope is agreed upfront. You know exactly what you're paying." },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-[#050505]">
      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-24 pb-12 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#F27D26]/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-white/5 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="mb-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">
              AI-Powered Digital Agency
            </span>
          </div>

          <h1 className="text-[11vw] md:text-[8vw] leading-[0.85] font-black uppercase tracking-tighter">
            YOUR MARKETING<br />
            SHOULD MAKE<br />
            <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.6)' }}>
              YOU MONEY.
            </span>
          </h1>

          <div className="mt-12 max-w-2xl">
            <p className="text-lg md:text-xl text-white/60 leading-relaxed">
              Adimpress builds websites, apps, and marketing systems designed to generate leads, make sales, and grow your business — not collect dust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link href="/contact"
                className="group flex items-center justify-center gap-3 bg-[#F27D26] px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#ff8c3a] transition-colors">
                Get a Free Conversion Audit <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/services"
                className="flex items-center justify-center gap-3 border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                See Our Services
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-12 mt-16">
            {[
              { value: "21+", label: "AI Agents" },
              { value: "50+", label: "Projects" },
              { value: "99.9%", label: "Uptime" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-black italic gradient-text">{s.value}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee */}
        <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden opacity-10 flex items-center border-t border-white/10">
          <div className="flex whitespace-nowrap animate-marquee text-[8vw] font-black uppercase tracking-tighter">
            WEBSITES • APPS • AI TOOLS • SEO • PAID ADS • CONTENT • AUTOMATION •&nbsp;
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-white py-8 px-8 border-y border-black/10">
        <div className="text-center text-[10px] font-bold uppercase tracking-[0.4em] text-black/30 mb-6">
          Trusted by forward-thinking brands in SaaS, Fintech & eCommerce
        </div>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-[10px] font-bold uppercase tracking-[0.3em] text-black/20">
          {["TechFlow", "NovaBrand", "DataPulse", "CloudScale", "MarketIQ", "GrowthLabs"].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white text-black py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26] mb-4 block">
              Everything you need
            </span>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85]">
              SHOW UP,<br />GET FOUND,<br />SELL.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 border-t border-l border-black/10">
            {services.map((s) => (
              <div key={s.num}
                className="p-10 md:p-12 border-r border-b border-black/10 group hover:bg-black hover:text-white transition-all duration-500">
                <div className="flex justify-between items-start mb-8">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-black/20">{s.num}</span>
                  <div className="text-[#F27D26]">{s.icon}</div>
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tight mb-1">{s.title}</h3>
                <div className="text-[#F27D26] text-sm font-bold uppercase tracking-widest mb-5">{s.headline}</div>
                <p className="text-base font-light text-black/60 group-hover:text-white/70 leading-relaxed mb-6">
                  {s.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {s.tags.map((t) => (
                    <span key={t}
                      className="text-[9px] font-bold uppercase tracking-widest px-3 py-1 border border-current text-black/30 group-hover:text-white/40">
                      {t}
                    </span>
                  ))}
                </div>
                <Link href="/services"
                  className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#F27D26] group-hover:underline">
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-[#050505] py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26] block mb-6">Why Adimpress</span>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9]">
                MOST AGENCIES SELL YOU A WEBSITE.
                <br />
                <span className="text-[#F27D26]">WE SELL YOU A GROWTH SYSTEM.</span>
              </h2>
              <p className="text-lg text-white/50 mt-6 leading-relaxed max-w-lg">
                We&apos;re built different. Every project starts with your business goal — not a template.
              </p>
              <Link href="/contact"
                className="inline-flex items-center gap-3 bg-[#F27D26] px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#ff8c3a] transition-colors mt-8">
                Start a Project <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-1">
              {differentiators.map((d) => (
                <div key={d.title}
                  className="flex gap-6 items-start p-6 border border-white/5 hover:border-[#F27D26]/30 hover:bg-white/5 transition-all">
                  <div className="text-[#F27D26] mt-0.5 shrink-0">{d.icon}</div>
                  <div>
                    <div className="font-black uppercase tracking-tight text-lg mb-1">{d.title}</div>
                    <div className="text-sm text-white/40 leading-relaxed">{d.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#050505] py-32 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26] block mb-4">How it works</span>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter">SIMPLE. FAST. EFFECTIVE.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", icon: <MessageSquare className="w-8 h-8" />, title: "Brief Us", desc: "Tell us your goals, competitors, and budget in 10 minutes. No 50-question discovery form." },
              { step: "02", icon: <Rocket className="w-8 h-8" />, title: "We Deploy", desc: "Our AI agents research, build strategy, and produce your first deliverable within 72 hours." },
              { step: "03", icon: <TrendingUp className="w-8 h-8" />, title: "You Scale", desc: "Watch your marketing compound while our agents optimize 24/7. Real-time dashboards." },
            ].map((p) => (
              <div key={p.step} className="text-center p-8 border border-white/5 hover:border-[#F27D26]/30 transition-all">
                <div className="text-[#F27D26] mb-4 flex justify-center">{p.icon}</div>
                <div className="text-5xl font-black italic text-[#F27D26] mb-3">{p.step}</div>
                <h3 className="text-xl font-black uppercase mb-3">{p.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white text-black py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26] block mb-4">What clients say</span>
            <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85]">
              RESULTS THAT SPEAK
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1 border-t border-l border-black/10">
            {testimonials.map((t) => (
              <div key={t.name}
                className="p-10 border-r border-b border-black/10 group hover:bg-black hover:text-white transition-all duration-500">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[#F27D26] flex items-center justify-center text-white font-bold text-sm">
                    {t.initial}
                  </div>
                  <div>
                    <div className="font-bold uppercase text-sm tracking-widest">{t.name}</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#F27D26]">{t.role}</div>
                  </div>
                </div>
                <p className="text-base font-light italic text-black/60 group-hover:text-white/70 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY PREVIEW */}
      <section className="bg-[#050505] py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-[#F27D26] to-[#ff8c3a] p-10 md:p-16 rounded-3xl">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <span className="text-white/60 text-xs font-bold uppercase tracking-widest">Featured Case Study</span>
                <h3 className="text-3xl font-black text-white mt-1">TechFlow SaaS</h3>
              </div>
              <span className="text-white/60 text-sm font-bold bg-white/10 px-4 py-1.5 rounded-full">B2B SaaS</span>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <p className="text-white/80 text-sm leading-relaxed">
                <strong className="text-white">Challenge:</strong> Zero organic traffic. 1.2x Google Ads ROAS. CAC killing growth.
                <br /><br />
                <strong className="text-white">Solution:</strong> SEO content engine + paid campaign restructure by Adimpress AI agents.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[{ v: "50K+", l: "Monthly Visitors" }, { v: "4.7x", l: "ROAS" }, { v: "62%", l: "CAC Reduced" }].map((m) => (
                  <div key={m.l} className="text-center bg-white/10 rounded-xl p-3">
                    <div className="text-2xl font-black text-white">{m.v}</div>
                    <div className="text-white/50 text-xs mt-1">{m.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <Link href="/case-studies"
              className="inline-flex items-center gap-2 text-white text-sm font-bold hover:underline">
              Read full case study →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#050505] py-32 px-8 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26] block mb-4">Common questions</span>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter">GOOD QUESTIONS.</h2>
          </div>
          <div className="space-y-2">
            {faqs.map((f, i) => (
              <div key={i} className="border border-white/5">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full py-6 px-6 flex justify-between items-center text-left group">
                  <span className="text-lg font-black uppercase tracking-tight group-hover:text-[#F27D26] transition-colors pr-8">
                    {f.q}
                  </span>
                  <span className={`shrink-0 text-[#F27D26] text-xl transition-transform ${openFaq === i ? "rotate-45" : ""}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-sm text-white/50 leading-relaxed border-t border-white/5 pt-4">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-[#050505] py-32 px-8 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26] block mb-6">Ready to show up different?</span>
          <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            MOST AGENCIES GIVE YOU A WEBSITE.
            <br />
            <span className="text-[#F27D26]">WE GIVE YOU ONE THAT CONVERTS.</span>
          </h2>
          <p className="text-white/50 mb-10 max-w-xl mx-auto">
            Tell us about your business. We&apos;ll show you exactly how our AI agent team will tackle your specific growth challenge.
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-3 bg-[#F27D26] px-12 py-5 text-sm font-black uppercase tracking-widest hover:bg-[#ff8c3a] transition-colors">
            Start the Conversation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
