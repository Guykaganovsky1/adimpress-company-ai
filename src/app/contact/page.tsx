"use client";
import { useState } from "react";
import type { Metadata } from "next";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", budget: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nBudget: ${form.budget}\n\n${form.message}`
    );
    window.location.href = `mailto:hello@adimpress.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="bg-[#050505] pt-24 pb-20">
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#F27D26]">Ready to show up different?</span>
              <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mt-4 mb-6 leading-tight">
                LET&apos;S BUILD SOMETHING THAT CONVERTS.
              </h1>
              <p className="text-lg text-white/50 leading-relaxed mb-8">
                Tell us about your business, your goals, and your budget. We&apos;ll show you exactly how our AI agent team will tackle your specific challenge.
              </p>

              <div className="space-y-4 text-white/60">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1">Email</div>
                  <a href="mailto:hello@adimpress.com" className="hover:text-[#F27D26] transition-colors">hello@adimpress.com</a>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1">Location</div>
                  <p>Koh Phangan, Thailand</p>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1">Social</div>
                  <div className="flex gap-4 text-sm">
                    <a href="https://www.instagram.com/adimpress" target="_blank" rel="noopener noreferrer" className="hover:text-[#F27D26] transition-colors">Instagram</a>
                    <a href="https://twitter.com/adimpress" target="_blank" rel="noopener noreferrer" className="hover:text-[#F27D26] transition-colors">Twitter</a>
                    <a href="https://www.linkedin.com/company/adimpress" target="_blank" rel="noopener noreferrer" className="hover:text-[#F27D26] transition-colors">LinkedIn</a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              {sent ? (
                <div className="text-center py-20 card">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-2xl font-black mb-3">We&apos;ll be in touch.</h3>
                  <p className="text-white/50">Expect a reply within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 block mb-2">Name</label>
                    <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-transparent border-b border-white/20 py-3 text-lg focus:outline-none focus:border-[#F27D26] transition-colors placeholder-white/20" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 block mb-2">Email</label>
                    <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full bg-transparent border-b border-white/20 py-3 text-lg focus:outline-none focus:border-[#F27D26] transition-colors placeholder-white/20" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 block mb-2">Company</label>
                    <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Your company"
                      className="w-full bg-transparent border-b border-white/20 py-3 text-lg focus:outline-none focus:border-[#F27D26] transition-colors placeholder-white/20" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 block mb-2">Monthly Budget</label>
                    <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full bg-transparent border-b border-white/20 py-3 text-lg focus:outline-none focus:border-[#F27D26] transition-colors text-white/50">
                      <option value="" className="bg-[#050505]">Select a range</option>
                      <option value="under-1k" className="bg-[#050505]">Under $1,500/mo</option>
                      <option value="1k-3k" className="bg-[#050505]">$1,500 - $3,000/mo</option>
                      <option value="3k-5k" className="bg-[#050505]">$3,000 - $5,000/mo</option>
                      <option value="5k-10k" className="bg-[#050505]">$5,000 - $10,000/mo</option>
                      <option value="10k+" className="bg-[#050505]">$10,000+/mo</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 block mb-2">What do you need?</label>
                    <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your project, goals, and what you're trying to achieve..."
                      rows={4}
                      className="w-full bg-transparent border-b border-white/20 py-3 text-lg focus:outline-none focus:border-[#F27D26] transition-colors resize-none placeholder-white/20" />
                  </div>
                  <button type="submit"
                    className="w-full bg-[#F27D26] py-4 font-bold uppercase tracking-widest hover:bg-[#ff8c3a] transition-colors">
                    Start a Project
                  </button>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/20 text-center">
                    No obligation. No sales pitch. Just data.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
