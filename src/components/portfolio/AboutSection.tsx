import React from "react";
import { Code2, BrainCircuit, LineChart, Database } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="space-y-12">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase mb-2">
          01 / About
        </h2>
        <h3 className="font-fraunces text-4xl font-extrabold text-[var(--foreground)] uppercase tracking-tighter">
          Background & Expertise
        </h3>
        <div className="w-full h-px bg-[var(--border-line)] mt-6"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-8 reveal bg-[var(--surface-secondary)] brutalist-border p-8">
          <p className="text-base text-[var(--text-body)] leading-relaxed font-mono">
            I am a software and quantitative developer with a focus on building
            robust financial technology and scalable machine learning
            applications. My work revolves around high-throughput data
            processing and algorithmic strategy modeling.
          </p>
          <div className="grid grid-cols-2 gap-px bg-[var(--border-line)] border border-[var(--border-line)]">
            {[
              { label: "Coding Exp", value: "3+ YRS" },
              { label: "Projects", value: "4+" },
              { label: "Algorithms", value: "10+" },
              { label: "Coffee", value: "INF" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-[var(--surface-secondary)] p-4 flex flex-col justify-center items-center text-center"
              >
                <div className="font-fraunces text-2xl font-extrabold text-[var(--foreground)] tracking-tighter">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] font-bold text-[var(--text-muted)] uppercase mt-2 tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--border-line)] brutalist-border reveal"
          style={{ transitionDelay: "100ms" }}
        >
          {[
            {
              icon: Code2,
              title: "Full-Stack",
              desc: "React, Next.js, Node, APIs",
            },
            {
              icon: BrainCircuit,
              title: "ML",
              desc: "PyTorch, Scikit, Opt",
            },
            {
              icon: LineChart,
              title: "Quant",
              desc: "Backtesting, Risk Models",
            },
            {
              icon: Database,
              title: "Data Eng",
              desc: "PostgreSQL, Pipelines",
            },
          ].map((Interest, i) => (
            <div
              key={i}
              className="p-6 bg-[var(--background)] hover:bg-[var(--foreground)] group transition-colors flex flex-col justify-between"
            >
              <div className="w-10 h-10 border border-[var(--border-line)] group-hover:border-[var(--background)] flex items-center justify-center mb-6">
                <Interest.icon className="w-5 h-5 text-[var(--foreground)] group-hover:text-[var(--background)]" />
              </div>
              <div>
                <h4 className="font-mono font-bold text-[var(--foreground)] group-hover:text-[var(--background)] text-sm uppercase mb-2 tracking-wide">
                  {Interest.title}
                </h4>
                <p className="font-mono text-xs text-[var(--text-muted)] group-hover:text-[var(--background)] opacity-70 leading-normal">
                  {Interest.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
