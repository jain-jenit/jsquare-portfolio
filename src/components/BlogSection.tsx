"use client";

import { useEffect, useRef } from "react";
import { Clock, ArrowRight, BookOpen } from "lucide-react";

const posts = [
  {
    slug: "why-physics-changes-how-you-think",
    title: "Why Physics Changes How You Think",
    excerpt:
      "Physics is not just about particles and equations. It is a complete system for understanding reality. Learning it rewires your brain to think clearly about everything.",
    category: "Physics Thinking",
    categoryColor: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    readTime: "5 min read",
    date: "Mar 2024",
    featured: true,
  },
  {
    slug: "the-art-of-asking-better-questions",
    title: "The Art of Asking Better Questions",
    excerpt:
      "The quality of your life is determined by the quality of your questions. Here is how I trained myself to ask deeper, more powerful questions.",
    category: "Life Philosophy",
    categoryColor: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30",
    readTime: "4 min read",
    date: "Feb 2024",
    featured: false,
  },
  {
    slug: "deep-work-in-the-age-of-distraction",
    title: "Deep Work in the Age of Distraction",
    excerpt:
      "How I structure my day to achieve 4–6 hours of deep, focused work. The habits, rituals, and mindset shifts that made it possible.",
    category: "Productivity",
    categoryColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    readTime: "6 min read",
    date: "Jan 2024",
    featured: false,
  },
  {
    slug: "quantum-entanglement-explained-simply",
    title: "Quantum Entanglement, Simply Explained",
    excerpt:
      "No math, no jargon. Just a clear, honest explanation of one of the most misunderstood concepts in physics. Einstein called it spooky action at a distance.",
    category: "Physics Thinking",
    categoryColor: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    readTime: "7 min read",
    date: "Dec 2023",
    featured: false,
  },
];

export default function BlogSection() {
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

  const featured = posts.find((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);

  return (
    <section id="blog" className="relative py-32 overflow-hidden">
      <div
        className="orb"
        style={{
          width: 400,
          height: 400,
          background: "rgba(6,182,212,0.08)",
          top: "20%",
          left: "0%",
        }}
      />

      <div ref={sectionRef} className="section-reveal max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="tag-pill">Blog</span>
          <h2
            className="text-4xl md:text-5xl font-black text-white mt-4 mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Thoughts & Essays
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Writing to think clearly. Physics, life philosophy, and productivity.
          </p>
        </div>

        {/* Featured post */}
        {featured && (
          <a
            href={`/blog/${featured.slug}`}
            className="block mb-8 glass-card rounded-3xl p-8 md:p-10 border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-purple-500/5 hover:border-violet-500/40 hover:scale-[1.01] transition-all duration-300 group"
          >
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`text-xs font-semibold border px-3 py-1 rounded-full ${featured.categoryColor}`}
              >
                ✦ Featured
              </span>
              <span
                className={`text-xs font-semibold border px-3 py-1 rounded-full ${featured.categoryColor}`}
              >
                {featured.category}
              </span>
            </div>
            <h3
              className="text-2xl md:text-3xl font-black text-white mb-3 group-hover:text-violet-300 transition-colors"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              {featured.title}
            </h3>
            <p className="text-white/50 text-base leading-relaxed mb-6 max-w-2xl">
              {featured.excerpt}
            </p>
            <div className="flex items-center gap-6 text-white/40 text-sm">
              <span className="flex items-center gap-1">
                <Clock size={13} />
                {featured.readTime}
              </span>
              <span>{featured.date}</span>
              <span className="ml-auto text-violet-400 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Read Essay <ArrowRight size={14} />
              </span>
            </div>
          </a>
        )}

        {/* Rest of posts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rest.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/10 hover:scale-[1.02] transition-all duration-300 group flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={14} className="text-white/30" />
                <span
                  className={`text-xs font-semibold border px-2 py-0.5 rounded-full ${post.categoryColor}`}
                >
                  {post.category}
                </span>
              </div>
              <h3
                className="text-base font-bold text-white mb-2 group-hover:text-violet-300 transition-colors flex-1"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                {post.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed mb-4 line-clamp-3">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-3 text-white/30 text-xs">
                <span className="flex items-center gap-1">
                  <Clock size={11} />
                  {post.readTime}
                </span>
                <span>{post.date}</span>
              </div>
            </a>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-10">
          <a
            href="/blog"
            className="inline-flex items-center gap-2 btn-outline px-6 py-3 rounded-2xl text-white text-sm font-semibold"
          >
            View All Posts <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
