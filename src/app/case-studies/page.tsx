import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies | Adimpress AI — Real Results",
  description: "Real campaigns. Real metrics. See how Adimpress AI drives measurable growth for SaaS, fintech, and eCommerce brands.",
};

const cases = [
  {
    slug: "techflow-saas",
    title: "TechFlow SaaS",
    industry: "B2B SaaS",
    tagline: "From Zero Organic to 50K Monthly Visitors in 4 Months",
    challenge: "Zero organic traffic. $50K/month paid spend with 1.2x ROAS. CAC was unsustainable.",
    solution: "Deployed 12 AI agents: Keyword Scout found 200+ keyword opportunities, Blog Architect built a 40-article content engine, SEO Agent fixed 150+ technical issues, Paid Ads Manager restructured campaign architecture.",
    results: "50,000+ monthly organic visitors in 4 months. Google Ads ROAS improved from 1.2x to 4.7x. CAC dropped 62%.",
    services: ["SEO Agent", "Content Writer", "Blog Architect", "Keyword Scout", "Paid Ads Manager", "Reporting Manager"],
    timeline: "90 days",
    metrics: [
      { v: "50K+", l: "Monthly Visitors" },
      { v: "4.7x", l: "ROAS Improvement" },
      { v: "62%", l: "CAC Reduction" },
    ],
    gradient: "from-[#F27D26] to-[#ff8c3a]",
  },
  {
    slug: "datapulse-fintech",
    title: "DataPulse",
    industry: "Fintech",
    tagline: "10,000 New Email Subscribers in 60 Days",
    challenge: "Launching a new fintech product. Zero brand recognition. Needed to build credibility and capture leads fast without a massive paid budget.",
    solution: "AI agents built full content + SEO strategy in 48 hours. Content Writer produced 24 educational articles. Social Media launched omnichannel presence. Lead Gen Agent built automated nurture sequences.",
    results: "10,000 new email subscribers in 60 days. 340% increase in branded search queries. Product waitlist hit 5,000 signups organically.",
    services: ["SEO Agent", "Content Writer", "Blog Architect", "Social Media Manager", "Lead Gen Agent", "Email Strategist"],
    timeline: "60 days",
    metrics: [
      { v: "10K", l: "New Subscribers" },
      { v: "340%", l: "Branded Search Lift" },
      { v: "5K", l: "Waitlist Signups" },
    ],
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    slug: "novabrand-ecommerce",
    title: "NovaBrand",
    industry: "eCommerce / DTC",
    tagline: "35% of Traffic Now Organic — Reducing Paid Dependency",
    challenge: "100% dependent on paid ads. One algorithm change and the business was at risk. Needed to diversify into organic channels fast.",
    solution: "Built organic growth engine: SEO content targeting buyer-intent keywords, product comparison content, blog addressing every customer question. Social Scheduler maintained consistent presence.",
    results: "Within 120 days, 35% of total traffic came from organic search. Paid dependency reduced from 100% to 65%. ROAS improved as organic compensated for paid efficiency drops.",
    services: ["SEO Agent", "Content Strategist", "Blog Architect", "Social Scheduler", "Community Manager", "Analytics Dashboard"],
    timeline: "120 days",
    metrics: [
      { v: "35%", l: "Organic Traffic Share" },
      { v: "65%", l: "Less Paid Dependence" },
      { v: "4x", l: "Content Speed" },
    ],
    gradient: "from-emerald-600 to-teal-500",
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="bg-[#050505] pt-24 pb-20">
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">Results that speak</span>
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mt-4 mb-6">
            CASE STUDIES
          </h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
            Real campaigns. Real metrics. AI agents delivering compounding growth for SaaS, fintech, and eCommerce brands.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12">
        <div className="max-w-7xl mx-auto space-y-8">
          {cases.map((cs) => (
            <article key={cs.slug} className="card overflow-hidden p-0">
              <div className={`bg-gradient-to-r ${cs.gradient} p-8 -mx-6 -mt-6 mb-6`}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-white/70 text-xs font-bold uppercase tracking-wider">{cs.industry}</span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">{cs.title}</h2>
                    <p className="text-white/80 text-sm mt-1">{cs.tagline}</p>
                  </div>
                  <span className="text-white/60 text-sm font-bold bg-white/10 px-4 py-1.5 rounded-full">{cs.timeline}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8 px-2">
                {cs.metrics.map((m) => (
                  <div key={m.l} className="text-center bg-white/5 rounded-xl p-4">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white">{m.v}</div>
                    <div className="text-white/50 text-xs mt-1">{m.l}</div>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-8 px-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white/40 mb-2">The Challenge</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{cs.challenge}</p>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white/40 mb-2">What We Did</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{cs.solution}</p>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white/40 mb-2">The Result</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{cs.results}</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 px-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-white/40 mb-3">AI Agents Deployed</h3>
                <div className="flex flex-wrap gap-2">
                  {cs.services.map((s) => (
                    <span key={s} className="text-[9px] font-bold uppercase tracking-widest bg-white/5 border border-white/10 text-white/50 px-3 py-1.5 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-12 mt-20">
        <div className="max-w-3xl mx-auto text-center card p-12">
          <h2 className="text-3xl font-black mb-4">Want results like these?</h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">
            Tell us about your business. We&apos;ll show you exactly how our AI agent team will tackle your specific growth challenge.
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-3 bg-[#F27D26] px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#ff8c3a] transition-colors">
            Start the Conversation →
          </Link>
        </div>
      </section>
    </div>
  );
}
