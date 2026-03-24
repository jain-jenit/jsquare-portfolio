"use client";

import { useEffect, useRef } from "react";

const timelineItems = [
  {
    year: "2020",
    title: "The Spark",
    description:
      "Discovered deep curiosity for physics and how the universe actually works.",
    color: "from-violet-600 to-purple-800",
    dot: "bg-violet-500",
  },
  {
    year: "2021",
    title: "Tech Exploration",
    description:
      "Dived into programming, built first projects, started exploring AI tools.",
    color: "from-cyan-600 to-teal-800",
    dot: "bg-cyan-500",
  },
  {
    year: "2022",
    title: "Deep Thinking",
    description:
      "Started questioning everything — systems, business models, life philosophy.",
    color: "from-fuchsia-600 to-pink-800",
    dot: "bg-fuchsia-500",
  },
  {
    year: "2023",
    title: "Building Begins",
    description:
      "Turned ideas into products. Started Product Idea Lab and research projects.",
    color: "from-blue-600 to-indigo-800",
    dot: "bg-blue-500",
  },
  {
    year: "2024+",
    title: "J Square Era",
    description:
      "Documenting the journey, writing, building and exploring life deeply.",
    color: "from-amber-600 to-orange-800",
    dot: "bg-amber-500",
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function AboutSection() {
  const sectionRef = useReveal();

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div
        className="orb"
        style={{
          width: 400,
          height: 400,
          background: "rgba(124,58,237,0.1)",
          top: "0%",
          right: "5%",
        }}
      />

      <div
        ref={sectionRef}
        className="section-reveal max-w-6xl mx-auto px-6"
      >
        {/* Header */}
        <div className="text-center mb-20">
          <span className="tag-pill">About Me</span>
          <h2
            className="text-4xl md:text-5xl font-black text-white mt-4 mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            The Story So Far
          </h2>
          <p className="text-white/50 text-lg max-w-3xl mx-auto leading-relaxed">
            I am a curious student who questions everything. I am interested in{" "}
            <span className="text-violet-400 font-medium">physics</span>, deep
            thinking,{" "}
            <span className="text-cyan-400 font-medium">product building</span>{" "}
            and understanding how the world works. Every system, every idea,
            every truth — I want to understand it from first principles.
          </p>
        </div>

        {/* Quote card */}
        <div className="glass-card rounded-3xl p-8 mb-20 border-l-4 border-violet-500 max-w-2xl mx-auto text-center">
          <p className="text-xl text-white/80 italic font-light leading-relaxed">
            &quot;The more I learn, the more I realize how much there is to
            explore.&quot;
          </p>
          <span className="text-violet-400 text-sm mt-3 block">— J Square</span>
        </div>

        {/* Timeline */}
        <div className="relative">
          <h3
            className="text-2xl font-bold text-white text-center mb-12"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            My Journey
          </h3>

          {/* Vertical line */}
          <div className="absolute left-1/2 top-16 bottom-0 w-[1px] bg-gradient-to-b from-violet-500/50 via-cyan-500/30 to-transparent hidden md:block" />

          <div className="space-y-8">
            {timelineItems.map((item, index) => (
              <div
                key={item.year}
                className={`flex flex-col md:flex-row items-center gap-6 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Card */}
                <div className="flex-1 glass-card rounded-2xl p-6 hover:border-violet-500/30 transition-all duration-300 group hover:-translate-y-1">
                  <div
                    className={`inline-flex text-xs font-bold text-white px-3 py-1 rounded-full bg-gradient-to-r ${item.color} mb-3`}
                  >
                    {item.year}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-12 flex-shrink-0 justify-center">
                  <div
                    className={`w-4 h-4 rounded-full ${item.dot} ring-4 ring-[#050508] shadow-lg`}
                  />
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
