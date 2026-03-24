"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, Sparkles } from "lucide-react";

const words = ["Builder", "Thinker", "Explorer", "Creator"];

export default function HeroSection() {
  const wordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
      const currentWord = words[wordIndex];
      if (wordRef.current) {
        if (!isDeleting) {
          wordRef.current.textContent = currentWord.slice(0, charIndex + 1);
          charIndex++;
          if (charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(type, 1800);
            return;
          }
        } else {
          wordRef.current.textContent = currentWord.slice(0, charIndex - 1);
          charIndex--;
          if (charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
          }
        }
      }
      setTimeout(type, isDeleting ? 60 : 100);
    };

    const timer = setTimeout(type, 500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToProjects = () => {
    document
      .querySelector("#projects")
      ?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-pattern"
    >
      {/* Background orbs */}
      <div
        className="orb"
        style={{
          width: 600,
          height: 600,
          background: "rgba(124,58,237,0.18)",
          top: "-10%",
          left: "-10%",
        }}
      />
      <div
        className="orb"
        style={{
          width: 500,
          height: 500,
          background: "rgba(6,182,212,0.12)",
          bottom: "-5%",
          right: "-5%",
        }}
      />
      <div
        className="orb"
        style={{
          width: 300,
          height: 300,
          background: "rgba(139,92,246,0.1)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium mb-8 animate-[fadeIn_0.6s_ease_0.2s_both]">
          <Sparkles size={14} className="pulse-glow" />
          <span>Welcome to my portfolio</span>
        </div>

        {/* Main heading */}
        <h1
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight text-white mb-4 animate-[fadeIn_0.6s_ease_0.4s_both]"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          J{" "}
          <span className="gradient-text">Square</span>
        </h1>

        {/* Animated subtitle */}
        <div className="text-xl md:text-2xl font-medium text-white/60 mb-6 animate-[fadeIn_0.6s_ease_0.5s_both]">
          Student · Thinker ·{" "}
          <span className="text-violet-400">
            <span ref={wordRef}></span>
            <span className="cursor-blink text-cyan-400">|</span>
          </span>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed animate-[fadeIn_0.6s_ease_0.6s_both]">
          I am exploring{" "}
          <span className="text-white/80 font-medium">science</span>,{" "}
          <span className="text-white/80 font-medium">technology</span>,{" "}
          <span className="text-white/80 font-medium">business</span> and life
          deeply.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-[fadeIn_0.6s_ease_0.7s_both]">
          <button
            onClick={scrollToProjects}
            className="btn-primary px-8 py-4 rounded-2xl text-white font-semibold text-base flex items-center gap-2 w-full sm:w-auto justify-center cursor-pointer"
          >
            <span>View Projects</span>
            <ArrowDown size={16} className="rotate-[-90deg]" />
          </button>
          <button
            onClick={scrollToContact}
            className="btn-outline px-8 py-4 rounded-2xl text-white font-semibold text-base w-full sm:w-auto justify-center cursor-pointer"
          >
            Contact Me
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-[fadeIn_0.6s_ease_0.9s_both]">
          {[
            { number: "5+", label: "Projects" },
            { number: "∞", label: "Curiosity" },
            { number: "1", label: "Mission" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-black gradient-text">
                {stat.number}
              </div>
              <div className="text-white/40 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() =>
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 hover:text-white/60 transition-colors float-anim cursor-pointer"
      >
        <ArrowDown size={24} />
      </button>

      {/* Keyframes */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
