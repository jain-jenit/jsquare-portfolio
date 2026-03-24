"use client";

import { Heart } from "lucide-react";
import { GithubIcon, TwitterIcon, LinkedinIcon, YoutubeIcon } from "@/components/SocialIcons";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: GithubIcon, href: "https://github.com" },
  { icon: TwitterIcon, href: "https://twitter.com" },
  { icon: LinkedinIcon, href: "https://linkedin.com" },
  { icon: YoutubeIcon, href: "https://youtube.com" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-16 overflow-hidden">
      <div
        className="orb"
        style={{
          width: 400,
          height: 200,
          background: "rgba(124,58,237,0.06)",
          bottom: "0",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-sm shadow-lg">
                J²
              </div>
              <span
                className="text-white font-bold text-lg"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                J Square
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              A curious student exploring science, technology, business and life
              deeply.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector(link.href)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-white/40 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-4">
              Connect
            </h4>
            <div className="flex gap-3 mb-4">
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-violet-500/20 border border-white/10 hover:border-violet-500/30 flex items-center justify-center text-white/50 hover:text-violet-400 transition-all"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
            <a
              href="mailto:hello@jsquare.dev"
              className="text-violet-400 hover:text-violet-300 text-sm transition-colors"
            >
              hello@jsquare.dev
            </a>
          </div>
        </div>

        {/* Quote */}
        <div className="text-center py-8 border-t border-white/5">
          <p
            className="text-xl font-medium gradient-text mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            &quot;Building myself while building the future.&quot;
          </p>
          <p className="text-white/30 text-sm flex items-center justify-center gap-1">
            © {new Date().getFullYear()} J Square. Made with{" "}
            <Heart size={12} className="text-red-400 inline" /> and curiosity.
          </p>
        </div>
      </div>
    </footer>
  );
}
