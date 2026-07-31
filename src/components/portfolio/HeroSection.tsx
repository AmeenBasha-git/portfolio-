import React from "react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-[75vh] flex flex-col md:flex-row items-center justify-between gap-12 relative"
    >
      {/* Floating Card Box for Hero Intro */}
      <div className="flex-1 space-y-6 reveal bg-white/90 backdrop-blur-md border border-[var(--color-border)] p-8 md:p-12 rounded-3xl shadow-xl shadow-slate-900/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[var(--color-navy)] via-[var(--color-amber)] to-[var(--color-navy)]"></div>

        <p className="font-mono text-xs md:text-sm font-semibold tracking-wider text-[var(--color-amber)] uppercase bg-amber-500/10 inline-block px-3 py-1 rounded-full border border-amber-500/20">
          Software & Quantitative Development
        </p>
        <h1 className="text-5xl md:text-7xl font-fraunces text-[var(--color-navy)] leading-tight font-extrabold">
          Ameen Basha
        </h1>
        <p className="text-base md:text-lg text-[var(--color-body)] leading-relaxed font-normal">
          Building high-performance full-stack systems, resilient ML pipelines,
          and algorithmic trading models. Bridging the gap between software
          engineering and quantitative finance.
        </p>
        <div className="pt-2 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3.5 bg-[var(--color-navy)] text-white hover:bg-slate-800 transition-all font-semibold text-sm rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3.5 bg-slate-100 border border-[var(--color-border)] text-[var(--color-navy)] hover:bg-slate-200 transition-all font-semibold text-sm rounded-xl shadow-sm hover:shadow"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Avatar Floating Box */}
      <div
        className="relative reveal flex-shrink-0"
        style={{ transitionDelay: "200ms" }}
      >
        <div className="w-80 h-80 md:w-96 md:h-96 bg-white border border-[var(--color-border)] p-4 rounded-3xl shadow-xl relative group">
          <div className="w-full h-full bg-slate-100 rounded-2xl overflow-hidden flex items-center justify-center border border-slate-200 relative">
            <Image
              src="/profile.jpg"
              alt="Ameen Basha"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 20rem, 24rem"
              priority
            />
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white border border-[var(--color-border)] px-4 py-2 rounded-full flex items-center gap-3 shadow-lg whitespace-nowrap">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-amber)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--color-amber)]"></span>
            </div>
            <span className="font-mono text-xs font-bold uppercase tracking-wide text-[var(--color-navy)]">
              Open to work
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
