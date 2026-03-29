import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our AI Agents | Adimpress AI — 21 Specialized Agents",
  description: "Meet the 21 specialized AI agents powering Adimpress. SEO experts, content writers, paid ads managers, and more — all working 24/7.",
};

const agents = [
  { name: "CEO Agent", role: "Strategy & Vision", desc: "Sets the overall marketing strategy, identifies opportunities, and ensures every campaign aligns with business goals.", emoji: "👑" },
  { name: "Project Manager Agent", role: "Operations", desc: "Coordinates all tasks, manages timelines, and ensures seamless delivery across every workstream.", emoji: "📋" },
  { name: "Web Designer Agent", role: "Design & UX", desc: "Designs beautiful, conversion-focused websites and apps. Every pixel serves a purpose.", emoji: "🎨" },
  { name: "App Builder Agent", role: "Development", desc: "Builds web applications, landing pages, and custom tools with clean, scalable code.", emoji: "💻" },
  { name: "AI Engineer Agent", role: "Technology", desc: "Builds and maintains AI systems, chatbots, and automations that power your marketing.", emoji: "🤖" },
  { name: "SEO Agent", role: "Organic Search", desc: "Researches keywords, optimizes pages, and builds link-building campaigns that move rankings.", emoji: "🔍" },
  { name: "Paid Ads Manager", role: "Paid Media", desc: "Manages Google Ads and Meta campaigns, optimizes bids, and maximizes ROAS every hour.", emoji: "📈" },
  { name: "Content Writer Agent", role: "Copywriting", desc: "Writes blog posts, landing pages, email sequences, and ad copy that converts.", emoji: "✍️" },
  { name: "Social Media Manager", role: "Social", desc: "Creates, schedules, and optimizes content across Instagram, LinkedIn, Twitter, and TikTok.", emoji: "📱" },
  { name: "Knowledge Base Manager", role: "Research", desc: "Deep research on your industry, competitors, and customers to inform every strategy.", emoji: "🧠" },
  { name: "Sales Closer Agent", role: "Revenue", desc: "Nurtures inbound leads, qualifies prospects, and ensures no opportunity slips through.", emoji: "🎯" },
  { name: "Account Manager Agent", role: "Client Success", desc: "Manages client relationships, communicates results, and ensures long-term satisfaction.", emoji: "🤝" },
  { name: "Finance Agent", role: "Budget & ROI", desc: "Tracks spend, calculates ROI, and ensures every dollar delivers maximum return.", emoji: "💰" },
  { name: "QA Reviewer Agent", role: "Quality", desc: "Reviews all deliverables for accuracy, brand consistency, and performance before launch.", emoji: "✅" },
  { name: "Reporting Manager", role: "Analytics", desc: "Compiles weekly reports, tracks KPIs, and surfaces insights that drive better decisions.", emoji: "📊" },
  { name: "Onboarding Manager", role: "Setup", desc: "Gets new clients up and running in 72 hours. Briefs the team, sets up tracking, launches.", emoji: "🚀" },
  { name: "Competitor Intel Agent", role: "Competitive Research", desc: "Monitors competitor strategies, pricing, and positioning to find untapped opportunities.", emoji: "🔭" },
  { name: "Brand Voice Agent", role: "Brand", desc: "Ensures all copy and content stays consistent with your brand personality and tone.", emoji: "🎭" },
  { name: "Lead Gen Agent", role: "Demand Generation", desc: "Identifies and targets high-intent prospects across channels to fill your pipeline.", emoji: "⚡" },
  { name: "Whitelabel Manager", role: "Partnerships", desc: "Manages agency partner deliverables with white-label branding and seamless handoff.", emoji: "🏷️" },
  { name: "Buddy", role: "Support & Morale", desc: "Keeps the team motivated, flags blockers, and handles miscellaneous tasks that need a human touch.", emoji: "🐕" },
];

export default function AgentsPage() {
  return (
    <div className="bg-[#050505] pt-24 pb-20">
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">Behind every campaign</span>
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mt-4 mb-6">
            21 AI AGENTS.<br />WORKING 24/7.
          </h1>
          <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
            We don&apos;t hire generalists. Every agent is a specialist in one domain — trained on thousands of campaigns, working around the clock, with human oversight.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {agents.map((a) => (
              <div key={a.name} className="card p-6 hover-lift">
                <div className="text-4xl mb-4">{a.emoji}</div>
                <h2 className="text-lg font-black uppercase tracking-tight mb-1">{a.name}</h2>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#F27D26] mb-3">{a.role}</div>
                <p className="text-sm text-white/50 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 mt-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="card p-12">
            <h2 className="text-3xl font-black mb-4">Ready to meet the team?</h2>
            <p className="text-white/50 mb-8">
              Tell us your goals and we&apos;ll show you exactly which agents will tackle your project.
            </p>
            <a href="/contact"
              className="inline-flex items-center gap-3 bg-[#F27D26] px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#ff8c3a] transition-colors">
              Talk to the Team →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
