"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, FlaskConical, Globe, BookOpen, Beaker } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";

const projects = [
  {
    title: "Physics Exploration Blog",
    description:
      "A deep-dive blog exploring quantum mechanics, relativity, and the philosophy of physics through clear, first-principles writing.",
    icon: BookOpen,
    iconColor: "text-violet-400",
    bg: "from-violet-500/15 to-purple-500/5",
    border: "border-violet-500/20",
    tags: ["Physics", "Writing", "Education"],
    status: "Live",
    statusColor: "bg-green-500",
    links: { live: "#", github: "#" },
  },
  {
    title: "AI Website Builder",
    description:
      "Built an AI-powered tool that generates production-ready websites from a single prompt. Uses GPT-4 API and React under the hood.",
    icon: Globe,
    iconColor: "text-cyan-400",
    bg: "from-cyan-500/15 to-teal-500/5",
    border: "border-cyan-500/20",
    tags: ["AI", "React", "GPT-4"],
    status: "In Progress",
    statusColor: "bg-amber-500",
    links: { live: "#", github: "#" },
  },
  {
    title: "Research Project",
    description:
      "An ongoing research project investigating the intersection of thermodynamics and information theory. Inspired by Landauer's principle.",
    icon: FlaskConical,
    iconColor: "text-fuchsia-400",
    bg: "from-fuchsia-500/15 to-pink-500/5",
    border: "border-fuchsia-500/20",
    tags: ["Research", "Physics", "Theory"],
    status: "Ongoing",
    statusColor: "bg-blue-500",
    links: { live: "#", github: "#" },
  },
  {
    title: "Product Idea Lab",
    description:
      "A curated collection of product ideas, market analyses, and MVP concepts. Documented thinking on building things that matter.",
    icon: Beaker,
    iconColor: "text-blue-400",
    bg: "from-blue-500/15 to-indigo-500/5",
    border: "border-blue-500/20",
    tags: ["Product", "Ideas", "Business"],
    status: "Active",
    statusColor: "bg-emerald-500",
    links: { live: "#", github: "#" },
  },
];

export default function ProjectsSection() {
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
    <section id="projects" className="relative py-32 overflow-hidden">
      <div
        className="orb"
        style={{
          width: 450,
          height: 450,
          background: "rgba(124,58,237,0.08)",
          top: "10%",
          right: "-5%",
        }}
      />

      <div
        ref={sectionRef}
        className="section-reveal max-w-6xl mx-auto px-6"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <span className="tag-pill">Projects</span>
          <h2
            className="text-4xl md:text-5xl font-black text-white mt-4 mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            What I&apos;ve Built
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Ideas turned into reality. Each project is a step deeper into understanding and building.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.title}
                className={`glass-card rounded-3xl overflow-hidden border ${project.border} bg-gradient-to-br ${project.bg} group hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300`}
              >
                {/* Header image area */}
                <div
                  className={`h-40 bg-gradient-to-br ${project.bg} flex items-center justify-center border-b ${project.border} relative overflow-hidden`}
                >
                  {/* Grid pattern inside card */}
                  <div className="absolute inset-0 grid-pattern opacity-30" />
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon size={28} className={project.iconColor} />
                    </div>
                  </div>
                  {/* Status badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <div className={`w-1.5 h-1.5 rounded-full ${project.statusColor} animate-pulse`} />
                    <span className="text-white text-xs font-medium">{project.status}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-xl font-bold text-white mb-2 group-hover:text-violet-300 transition-colors"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag-pill">{tag}</span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <a
                      href={project.links.live}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl btn-primary text-white text-sm font-medium"
                    >
                      <ExternalLink size={14} />
                      View Project
                    </a>
                    <a
                      href={project.links.github}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl btn-outline text-white text-sm font-medium"
                    >
                      <GithubIcon size={14} />
                      Source
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
