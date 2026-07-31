import React from "react";
import { Briefcase } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section id="experience" className="space-y-12">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-widest text-[var(--color-amber)] uppercase mb-2">
          02 / Experience
        </h2>
        <h3 className="font-fraunces text-3xl font-bold text-[var(--color-navy)]">
          Work History
        </h3>
        <div className="w-full h-px bg-[var(--color-border)] mt-4"></div>
      </div>

      <div className="relative pl-6 md:pl-0 reveal">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[var(--color-border)] -translate-x-1/2"></div>

        <div className="md:w-1/2 md:pr-10 relative">
          <div className="absolute left-[-31px] md:right-[-5px] md:left-auto top-6 w-3 h-3 rounded-full bg-[var(--color-amber)] ring-4 ring-white z-10 shadow-md"></div>

          <div className="bg-white/90 backdrop-blur-md border border-[var(--color-border)] p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
            <span className="font-mono text-xs font-bold text-[var(--color-amber)] bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 inline-block mb-3">
              May 2023 — Aug 2023
            </span>
            <h3 className="font-fraunces text-2xl font-bold text-[var(--color-navy)] mb-1">
              ML Intern
            </h3>
            <h4 className="text-[var(--color-body)] text-sm font-semibold mb-4 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[var(--color-amber)]" />
              Sabeena Digital Media Services
            </h4>
            <ul className="space-y-3 text-sm text-[var(--color-body)] leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-amber)] font-bold mt-0.5">
                  ▹
                </span>
                Trained and optimized machine learning models for predictive
                analytics, increasing forecasting accuracy by 15%.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-amber)] font-bold mt-0.5">
                  ▹
                </span>
                Architected robust data pipelines to process and clean large
                datasets, ensuring high data quality for modeling.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--color-amber)] font-bold mt-0.5">
                  ▹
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
