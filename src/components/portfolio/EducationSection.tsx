import React from "react";
import { GraduationCap } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="space-y-12">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase mb-2">
          05 / Education
        </h2>
        <h3 className="font-fraunces text-4xl font-extrabold text-[var(--foreground)] uppercase tracking-tighter">
          Academic Foundation
        </h3>
        <div className="w-full h-px bg-[var(--border-line)] mt-6"></div>
      </div>

      <div className="bg-[var(--surface-secondary)] brutalist-border p-8 md:p-10 reveal group hover:border-[var(--foreground)] transition-colors duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-8 border-b border-[var(--border-line)] group-hover:border-[var(--foreground)] transition-colors">
          <div>
            <h3 className="font-mono text-2xl font-bold text-[var(--foreground)] mb-2 uppercase tracking-tighter transition-colors">
              Saveetha Engineering College
            </h3>
            <p className="text-[var(--text-body)] group-hover:text-[var(--foreground)] font-bold flex items-center gap-3 font-mono tracking-widest uppercase text-xs transition-colors">
              <GraduationCap className="w-5 h-5 text-[var(--foreground)] transition-colors" />
              B.Tech Information Technology
            </p>
          </div>
          <div className="font-mono text-xs font-bold text-[var(--foreground)] border border-[var(--border-line)] group-hover:border-[var(--foreground)] px-4 py-2 self-start md:self-auto uppercase tracking-widest transition-colors">
            Expected 2025
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h4 className="font-mono text-xs font-bold uppercase text-[var(--text-muted)] group-hover:text-[var(--foreground)] mb-6 tracking-widest transition-colors">
              Relevant Coursework
            </h4>
            <ul className="space-y-4 text-sm text-[var(--text-body)] group-hover:text-[var(--foreground)] font-mono uppercase tracking-wide transition-colors">
              <li className="flex items-center gap-3">
                <span className="text-[var(--foreground)] font-bold">[+]</span>{" "}
                Data Structures & Algorithms
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[var(--foreground)] font-bold">[+]</span>{" "}
                Machine Learning
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[var(--foreground)] font-bold">[+]</span>{" "}
                Probability & Statistics
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[var(--foreground)] font-bold">[+]</span>{" "}
                Financial Engineering
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-xs font-bold uppercase text-[var(--text-muted)] group-hover:text-[var(--foreground)] mb-6 tracking-widest transition-colors">
              Achievements
            </h4>
            <ul className="space-y-4 text-sm text-[var(--text-body)] group-hover:text-[var(--foreground)] font-mono uppercase tracking-wide transition-colors">
              <li className="flex items-start gap-3">
                <span className="text-[var(--foreground)] font-bold mt-0.5">[+]</span>
                <span className="leading-relaxed">
                  Winner, National FinTech Hackathon 2023 (Algorithmic Trading
                  track)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--foreground)] font-bold mt-0.5">[+]</span>
                <span className="leading-relaxed">
                  Published researcher in optimizing ML inference on edge devices
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
