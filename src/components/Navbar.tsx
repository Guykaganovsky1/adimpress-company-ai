"use client";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/agents", label: "Agents" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center glass border-b border-white/5">
      <Link href="/" className="text-2xl font-black italic tracking-tighter gradient-text">
        ADIMPRESS
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href}
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 hover:text-[#F27D26] transition-colors">
            {link.label}
          </Link>
        ))}
        <Link href="/contact"
          className="bg-white text-black px-5 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-[#F27D26] hover:text-white transition-all">
          Free Audit
        </Link>
      </div>

      <button onClick={() => setOpen(!open)} className="md:hidden text-white" aria-label="Toggle menu">
        {open ? (
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {open && (
        <div className="fixed inset-0 top-16 bg-black/95 z-40 flex flex-col items-center justify-center gap-8 md:hidden">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
              className="text-2xl font-black uppercase tracking-tighter italic hover:text-[#F27D26] transition-colors">
              {link.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}
            className="bg-[#F27D26] text-white px-8 py-3 text-sm font-bold uppercase tracking-widest">
            Free Audit
          </Link>
        </div>
      )}
    </nav>
  );
}
