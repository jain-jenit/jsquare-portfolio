"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, TwitterIcon, LinkedinIcon, YoutubeIcon } from "@/components/SocialIcons";

const socials = [
  { icon: GithubIcon, label: "GitHub", href: "https://github.com", color: "hover:text-white" },
  { icon: TwitterIcon, label: "Twitter / X", href: "https://twitter.com", color: "hover:text-sky-400" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com", color: "hover:text-blue-400" },
  { icon: YoutubeIcon, label: "YouTube", href: "https://youtube.com", color: "hover:text-red-400" },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulate submission (replace with real email service like Resend/EmailJS)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div
        className="orb"
        style={{
          width: 500,
          height: 500,
          background: "rgba(124,58,237,0.1)",
          bottom: "0%",
          right: "0%",
        }}
      />
      <div
        className="orb"
        style={{
          width: 350,
          height: 350,
          background: "rgba(6,182,212,0.08)",
          top: "10%",
          left: "0%",
        }}
      />

      <div ref={sectionRef} className="section-reveal max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="tag-pill">Contact</span>
          <h2
            className="text-4xl md:text-5xl font-black text-white mt-4 mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Let&apos;s Connect
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Have an idea, a question, or just want to say hi? I&apos;m always open to interesting conversations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Left: Info */}
          <div className="flex flex-col gap-6">
            {/* Email card */}
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
                  <Mail size={18} className="text-violet-400" />
                </div>
                <div>
                  <p className="text-white/40 text-xs">Email me at</p>
                  <a
                    href="mailto:hello@jsquare.dev"
                    className="text-white font-semibold hover:text-violet-400 transition-colors"
                  >
                    hello@jsquare.dev
                  </a>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <p className="text-white/50 text-sm mb-4">Find me on</p>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-white/50 ${s.color} text-sm font-medium`}
                    >
                      <Icon size={16} />
                      {s.label}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card rounded-2xl p-6 border border-emerald-500/20 bg-emerald-500/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-sm font-semibold">Open to collaboration</span>
              </div>
              <p className="text-white/40 text-sm">
                Currently available for interesting projects, research collaborations, and conversations.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="glass-card rounded-3xl p-8 border border-white/5">
            {status === "success" ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-8">
                <CheckCircle2 size={48} className="text-emerald-400" />
                <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                <p className="text-white/50 text-sm">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-white/50 text-xs mb-1.5 block font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-violet-500/5 transition-all"
                  />
                </div>
                <div>
                  <label className="text-white/50 text-xs mb-1.5 block font-medium">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-violet-500/5 transition-all"
                  />
                </div>
                <div>
                  <label className="text-white/50 text-xs mb-1.5 block font-medium">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Your message here..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-violet-500/5 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-primary w-full py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {status === "loading" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
