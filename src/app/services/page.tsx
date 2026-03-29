import type { Metadata } from "next";
import { Globe, Cpu, Search, Target, TrendingUp, BarChart3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Services | Adimpress AI — Agentic AI Marketing Agency",
  description: "Websites, AI automation, SEO, paid ads. We build marketing systems that generate leads and grow your business.",
};

const services = [
  {
    icon: <Globe className="w-10 h-10" />,
    title: "Websites & Apps",
    headline: "Built to Perform",
    desc: "Your website is your best salesperson. We build sites and apps that load fast, rank on Google, and turn visitors into paying customers. From landing pages to full e-commerce builds.",
    tags: ["Web Design", "Development", "E-Commerce", "Landing Pages", "CMS Setup", "Conversion Optimization"],
    price: "From $2,500",
  },
  {
    icon: <Cpu className="w-10 h-10" />,
    title: "AI & Automation",
    headline: "That Works for Your Business",
    desc: "Stop spending hours on tasks a machine can do better. We build AI chatbots, automations, and intelligent tools that handle the busywork — customer service bots, lead qualification, internal tools.",
    tags: ["AI Chatbots", "Automation", "Lead Qualification", "Workflows", "CRM Integration"],
    price: "From $1,500/mo",
  },
  {
    icon: <Search className="w-10 h-10" />,
    title: "SEO & Content",
    headline: "Get Found on Page One",
    desc: "No fluff. Just rankings. Our SEO combines technical optimization with AI-powered content that earns citations and backlinks. We track every keyword, every ranking, every dollar of organic traffic.",
    tags: ["Technical SEO", "Content Strategy", "Link Building", "Agentic SEO", "Keyword Research"],
    price: "From $1,500/mo",
  },
  {
    icon: <Target className="w-10 h-10" />,
    title: "Paid Advertising",
    headline: "Ads That Pay for Themselves",
    desc: "We manage Google Ads and Meta campaigns that bring qualified leads at a price that makes sense. No vanity metrics — just conversions you can track. We don't start campaigns until we know your numbers.",
    tags: ["Google Ads", "Meta Ads", "PPC", "Conversion Tracking", "Audience Modeling"],
    price: "From $2,000/mo",
  },
  {
    icon: <TrendingUp className="w-10 h-10" />,
    title: "Content & Copywriting",
    headline: "Words That Sell",
    desc: "Every word on your site should earn its place. We write copy that's benefit-driven, clear, and optimized for both humans and search engines — by specialists who understand your industry.",
    tags: ["Copywriting", "Content Writing", "Brand Voice", "Landing Page Copy", "Email Sequences"],
    price: "From $800/mo",
  },
  {
    icon: <BarChart3 className="w-10 h-10" />,
    title: "Analytics & Reporting",
    headline: "Data You Can Actually Use",
    desc: "Most agencies bury you in dashboards. We give you real-time visibility into what matters — traffic, leads, revenue impact — in plain English with actionable recommendations.",
    tags: ["Google Analytics", "Real-Time Dashboards", "Weekly Reports", "ROI Tracking"],
    price: "From $500/mo",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#050505] pt-24 pb-20">
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">What we do</span>
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mt-4 mb-6">
            SERVICES
          </h1>
          <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
            Every service is powered by specialized AI agents, reviewed by senior strategists. We build marketing systems — not isolated tactics.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="card p-8 hover-lift">
                <div className="text-[#F27D26] mb-6">{s.icon}</div>
                <h2 className="text-2xl font-black uppercase tracking-tight mb-1">{s.title}</h2>
                <div className="text-[#F27D26] text-sm font-bold uppercase tracking-widest mb-4">{s.headline}</div>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{s.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {s.tags.map((t) => (
                    <span key={t} className="text-[9px] font-bold uppercase tracking-widest text-white/30 border border-white/10 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="text-2xl font-black italic gradient-text">{s.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 mt-20">
        <div className="max-w-3xl mx-auto text-center card p-12">
          <h2 className="text-3xl font-black mb-4">Need a custom package?</h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">
            Most clients combine services. Tell us what you&apos;re trying to achieve and we&apos;ll build the right combination for your goals.
          </p>
          <a href="/contact"
            className="inline-flex items-center gap-3 bg-[#F27D26] px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#ff8c3a] transition-colors">
            Get a Custom Quote →
          </a>
        </div>
      </section>
    </div>
  );
}
