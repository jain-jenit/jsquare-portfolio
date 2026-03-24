"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-opacity duration-600 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
      style={{ background: "#050508" }}
    >
      {/* Orbs */}
      <div
        className="orb"
        style={{
          width: 400,
          height: 400,
          background: "rgba(124,58,237,0.2)",
          top: "20%",
          left: "20%",
        }}
      />
      <div
        className="orb"
        style={{
          width: 300,
          height: 300,
          background: "rgba(6,182,212,0.15)",
          bottom: "20%",
          right: "20%",
        }}
      />

      <div className="relative z-10 text-center">
        {/* Logo */}
        <div className="mb-8 pulse-glow">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white text-3xl font-black shadow-2xl">
            J²
          </div>
        </div>

        {/* Name */}
        <h1
          className="text-4xl font-black tracking-tight text-white mb-2"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          J Square
        </h1>
        <p className="text-white/40 text-sm tracking-widest uppercase mb-10">
          Loading Portfolio...
        </p>

        {/* Progress bar */}
        <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mx-auto">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-white/30 text-xs mt-3">{progress}%</p>
      </div>
    </div>
  );
}
