import Link from "next/link";

const links = [
  { href: "/services", label: "Services" },
  { href: "/agents", label: "Agents" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 py-16 px-8 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="text-3xl font-black italic tracking-tighter gradient-text mb-3">ADIMPRESS</div>
            <p className="text-white/50 text-sm mb-4">
              Agentic AI marketing agency. 21 specialized agents, 24/7.
            </p>
            <p className="text-white/30 text-xs">Koh Phangan, Thailand</p>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-4">Navigation</div>
            <div className="flex flex-col gap-3">
              {links.map((l) => (
                <Link key={l.href} href={l.href}
                  className="text-sm text-white/60 hover:text-[#F27D26] transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-4">Contact</div>
            <a href="mailto:hello@adimpress.com"
              className="text-sm text-white/60 hover:text-[#F27D26] transition-colors block mb-4">
              hello@adimpress.com
            </a>
            <div className="flex gap-4 text-sm text-white/40">
              <a href="https://www.instagram.com/adimpress" target="_blank" rel="noopener noreferrer"
                className="hover:text-[#F27D26] transition-colors">Instagram</a>
              <a href="https://twitter.com/adimpress" target="_blank" rel="noopener noreferrer"
                className="hover:text-[#F27D26] transition-colors">Twitter</a>
              <a href="https://www.linkedin.com/company/adimpress" target="_blank" rel="noopener noreferrer"
                className="hover:text-[#F27D26] transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">
            © 2026 Adimpress. AI-powered. Human-reviewed.
          </div>
        </div>
      </div>
    </footer>
  );
}
