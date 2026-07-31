import React from "react";
import { Briefcase } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section id="experience" className="space-y-12">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase mb-2">
          03 / Experience
        </h2>
        <h3 className="font-fraunces text-4xl font-extrabold text-[var(--foreground)] uppercase tracking-tighter">
          Work History
        </h3>
        <div className="w-full h-px bg-[var(--border-line)] mt-6"></div>
      </div>

      <div className="relative pl-6 md:pl-0 reveal">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[var(--border-line)] -translate-x-1/2"></div>

        <div className="md:w-1/2 md:pr-10 relative">
          <div className="absolute left-[-29px] md:right-[-6.5px] md:left-auto top-6 w-3 h-3 bg-[var(--background)] border-2 border-[var(--foreground)] z-10"></div>

          <div className="bg-[var(--surface-secondary)] brutalist-border p-8 hover:bg-[var(--foreground)] group transition-colors duration-500">
            <span className="font-mono text-xs font-bold text-[var(--foreground)] group-hover:text-[var(--background)] border border-[var(--border-line)] group-hover:border-[var(--background)] px-3 py-1 inline-block mb-4 uppercase tracking-widest">
              May 2023 — Aug 2023
            </span>
            <h3 className="font-mono text-2xl font-bold text-[var(--foreground)] group-hover:text-[var(--background)] mb-1 uppercase tracking-tighter">
              ML Intern
            </h3>
            <h4 className="text-[var(--text-muted)] group-hover:text-[var(--background)] group-hover:opacity-80 text-sm font-bold mb-6 flex items-center gap-2 uppercase font-mono tracking-wider">
              <Briefcase className="w-4 h-4 text-[var(--foreground)] group-hover:text-[var(--background)]" />
              Sabeena Digital Media Services
            </h4>
            <ul className="space-y-4 text-sm text-[var(--text-body)] group-hover:text-[var(--background)] leading-relaxed font-mono">
              <li className="flex items-start gap-3">
                <span className="text-[var(--foreground)] group-hover:text-[var(--background)] font-bold mt-0.5">
                  [+]
                </span>
                Trained and optimized machine learning models for predictive
                analytics, increasing forecasting accuracy by 15%.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--foreground)] group-hover:text-[var(--background)] font-bold mt-0.5">
                  [+]
                </span>
                Architected robust data pipelines to process and clean large
                datasets, ensuring high data quality for modeling.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--foreground)] group-hover:text-[var(--background)] font-bold mt-0.5">
                  [+]
                </span>
                Collaborated with cross-functional teams to translate business
                requirements into technical ML solutions.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
