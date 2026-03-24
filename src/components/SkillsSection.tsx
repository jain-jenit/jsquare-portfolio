"use client";

import { useEffect, useRef } from "react";
import {
  Atom,
  Brain,
  Code2,
  Bot,
  Lightbulb,
} from "lucide-react";

const skills = [
  {
    icon: Atom,
    title: "Physics Thinking",
    description:
      "Understanding the world through first principles, quantum mechanics, and classical physics.",
    color: "from-violet-500/20 to-purple-500/10",
    border: "border-violet-500/20",
    iconColor: "text-violet-400",
    glow: "hover:shadow-violet-500/20",
    level: 88,
    tags: ["First Principles", "Quantum", "Mechanics"],
  },
  {
    icon: Brain,
    title: "Deep Learning Mindset",
    description:
      "Thinking in systems, patterns, and second-order effects. Connecting dots across domains.",
    color: "from-fuchsia-500/20 to-pink-500/10",
    border: "border-fuchsia-500/20",
    iconColor: "text-fuchsia-400",
    glow: "hover:shadow-fuchsia-500/20",
    level: 92,
    tags: ["Systems", "Patterns", "Mental Models"],
  },
  {
    icon: Brain,
    title: "Problem Solving",
    description:
      "Breaking complex problems into clean, elegant solutions using analytical reasoning.",
    color: "from-cyan-500/20 to-teal-500/10",
    border: "border-cyan-500/20",
    iconColor: "text-cyan-400",
    glow: "hover:shadow-cyan-500/20",
    level: 85,
    tags: ["Analysis", "Strategy", "Critical Thinking"],
  },
  {
    icon: Code2,
    title: "Programming",
    description:
      "Building web apps, scripts and tools. Comfortable with JavaScript, Python, and modern frameworks.",
    color: "from-blue-500/20 to-indigo-500/10",
    border: "border-blue-500/20",
    iconColor: "text-blue-400",
    glow: "hover:shadow-blue-500/20",
    level: 75,
    tags: ["JavaScript", "Python", "Next.js"],
  },
  {
    icon: Bot,
    title: "AI Tools",
    description:
      "Leveraging cutting-edge AI to accelerate research, writing, coding, and product building.",
    color: "from-emerald-500/20 to-green-500/10",
    border: "border-emerald-500/20",
    iconColor: "text-emerald-400",
    glow: "hover:shadow-emerald-500/20",
    level: 90,
    tags: ["Prompting", "LLMs", "Automation"],
  },
  {
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "The meta-skill. Asking better questions, embracing uncertainty, and never stopping to wonder.",
    color: "from-amber-500/20 to-orange-500/10",
    border: "border-amber-500/20",
    iconColor: "text-amber-400",
    glow: "hover:shadow-amber-500/20",
    level: 99,
    tags: ["Questions", "Wonder", "Growth"],
  },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div
        className="orb"
        style={{
          width: 500,
          height: 500,
          background: "rgba(6,182,212,0.08)",
          bottom: "0%",
          left: "0%",
        }}
      />

      <div
        ref={sectionRef}
        className="section-reveal max-w-6xl mx-auto px-6"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <span className="tag-pill">Skills</span>
          <h2
            className="text-4xl md:text-5xl font-black text-white mt-4 mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            What I Bring
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            A unique blend of scientific thinking, technical skills, and creative problem solving.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.title}
                className={`glass-card rounded-3xl p-6 border ${skill.border} bg-gradient-to-br ${skill.color} hover:scale-[1.02] transition-all duration-300 ${skill.glow} hover:shadow-xl group`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={22} className={skill.iconColor} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-2">
                  {skill.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {skill.description}
                </p>

                {/* Progress bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-white/40 mb-1">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color.replace("/20", "").replace("/10", "")} transition-all duration-1000`}
                      style={{
                        width: `${skill.level}%`,
                        background:
                          skill.iconColor === "text-violet-400"
                            ? "linear-gradient(90deg, #7c3aed, #a78bfa)"
                            : skill.iconColor === "text-fuchsia-400"
                            ? "linear-gradient(90deg, #c026d3, #e879f9)"
                            : skill.iconColor === "text-cyan-400"
                            ? "linear-gradient(90deg, #0891b2, #22d3ee)"
                            : skill.iconColor === "text-blue-400"
                            ? "linear-gradient(90deg, #2563eb, #60a5fa)"
                            : skill.iconColor === "text-emerald-400"
                            ? "linear-gradient(90deg, #059669, #34d399)"
                            : "linear-gradient(90deg, #d97706, #fbbf24)",
                      }}
                    />
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {skill.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
