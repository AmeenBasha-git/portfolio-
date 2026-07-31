import React from "react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-[85vh] flex flex-col justify-center relative pt-20"
    >
      <div className="flex flex-col items-start gap-8 z-10 w-full relative">
        <div className="w-full max-w-5xl reveal">
          <p className="font-mono text-xs md:text-sm font-bold tracking-[0.2em] text-[var(--foreground)] uppercase mb-6 opacity-70">
            Software & Quantitative Development
          </p>
          <h1 className="text-[14vw] md:text-[11vw] leading-[0.85] font-fraunces text-[var(--foreground)] font-extrabold uppercase tracking-tighter break-words mb-10">
            Ameen
            <br />
            Basha
          </h1>
        </div>

        <div className="w-full max-w-2xl flex flex-col gap-8 reveal" style={{ transitionDelay: "100ms" }}>
          <p className="text-base md:text-xl text-[var(--text-body)] leading-relaxed font-normal font-mono">
            Building high-performance full-stack systems, resilient ML pipelines,
            and algorithmic trading models. Bridging the gap between software
            engineering and quantitative finance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
            <a
              href="#projects"
              className="px-8 py-4 bg-[var(--foreground)] text-[var(--background)] brutalist-border hover:bg-[var(--background)] hover:text-[var(--foreground)] transition-colors font-mono font-bold text-sm uppercase tracking-widest text-center"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-[var(--background)] text-[var(--foreground)] brutalist-border hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-colors font-mono font-bold text-sm uppercase tracking-widest text-center"
            >
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Floating Image / Brutalist Accent */}
      <div className="absolute right-0 top-1/4 -z-10 opacity-30 md:opacity-50 mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-700 reveal" style={{ transitionDelay: "200ms" }}>
        <div className="w-64 h-80 md:w-[24rem] md:h-[32rem] brutalist-border relative overflow-hidden">
          <Image
            src="/profile.jpg"
            alt="Ameen Basha"
            fill
            className="object-cover scale-110 hover:scale-100 transition-transform duration-1000"
            sizes="(max-width: 768px) 16rem, 24rem"
            priority
          />
        </div>
      </div>
    </section>
  );
}
