import React from "react";
import { GraduationCap } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="space-y-12">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-widest text-[var(--color-amber)] uppercase mb-2">
          05 / Education
        </h2>
        <h3 className="font-fraunces text-3xl font-bold text-[var(--color-navy)]">
          Academic Foundation
        </h3>
        <div className="w-full h-px bg-[var(--color-border)] mt-4"></div>
      </div>

      <div className="bg-white/90 backdrop-blur-md border border-[var(--color-border)] p-8 md:p-10 rounded-3xl shadow-lg reveal">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div>
            <h3 className="font-fraunces text-2xl font-bold text-[var(--color-navy)] mb-1">
              Saveetha Engineering College
            </h3>
            <p className="text-[var(--color-body)] font-semibold flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[var(--color-amber)]" />
              B.Tech Information Technology
            </p>
          </div>
          <div className="font-mono text-xs font-bold text-[var(--color-navy)] bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full self-start md:self-auto">
            Expected 2025
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-mono text-xs font-bold uppercase text-[var(--color-amber)] mb-3 tracking-wider">
              Relevant Coursework
            </h4>
            <ul className="space-y-2 text-sm text-[var(--color-body)] font-medium">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[var(--color-amber)] rounded-full"></span>{" "}
                Data Structures & Algorithms
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[var(--color-amber)] rounded-full"></span>{" "}
                Machine Learning
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[var(--color-amber)] rounded-full"></span>{" "}
                Probability & Statistics
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[var(--color-amber)] rounded-full"></span>{" "}
                Financial Engineering
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-xs font-bold uppercase text-[var(--color-amber)] mb-3 tracking-wider">
              Achievements
            </h4>
            <ul className="space-y-2 text-sm text-[var(--color-body)] font-medium">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-[var(--color-amber)] rounded-full mt-1.5 flex-shrink-0"></span>
                <span>
                  Winner, National FinTech Hackathon 2023 (Algorithmic Trading
                  track)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-[var(--color-amber)] rounded-full mt-1.5 flex-shrink-0"></span>
                <span>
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
