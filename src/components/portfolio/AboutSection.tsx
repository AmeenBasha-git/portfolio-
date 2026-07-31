import React from "react";
import { Code2, BrainCircuit, LineChart, Database } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="space-y-12">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-widest text-[var(--color-amber)] uppercase mb-2">
          01 / About
        </h2>
        <h3 className="font-fraunces text-3xl font-bold text-[var(--color-navy)]">
          Background & Expertise
        </h3>
        <div className="w-full h-px bg-[var(--color-border)] mt-4"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-8 reveal bg-white/90 backdrop-blur-md border border-[var(--color-border)] p-8 rounded-3xl shadow-lg">
          <p className="text-base text-[var(--color-body)] leading-relaxed">
            I am a software and quantitative developer with a focus on building
            robust financial technology and scalable machine learning
            applications. My work revolves around high-throughput data
            processing and algorithmic strategy modeling.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-2">
            {[
              { label: "Coding Experience", value: "3+ Years" },
              { label: "Live Projects", value: "4+" },
              { label: "Algorithms Built", value: "10+" },
              { label: "Coffee Consumed", value: "Infinite" },
            ].map((stat, i) => (
              <div
                key={i}
                className="border-l-4 border-[var(--color-amber)] pl-4 bg-slate-50 p-3 rounded-r-xl border-y border-r border-slate-200"
              >
                <div className="font-fraunces text-2xl font-extrabold text-[var(--color-navy)]">
                  {stat.value}
                </div>
                <div className="font-mono text-xs font-semibold text-[var(--color-muted)] uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 reveal"
          style={{ transitionDelay: "100ms" }}
        >
          {[
            {
              icon: Code2,
              title: "Full-Stack Engineering",
              desc: "React, Next.js, Node, REST & GraphQL APIs",
            },
            {
              icon: BrainCircuit,
              title: "Machine Learning",
              desc: "PyTorch, Scikit, Model Optimization",
            },
            {
              icon: LineChart,
              title: "Quantitative Finance",
              desc: "Backtesting, Options Greeks, Risk Models",
            },
            {
              icon: Database,
              title: "Data Engineering",
              desc: "PostgreSQL, Redis, Scalable Pipelines",
            },
          ].map((Interest, i) => (
            <div
              key={i}
              className="p-6 bg-white/90 backdrop-blur-md border border-[var(--color-border)] rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center mb-4 border border-amber-500/20">
                <Interest.icon className="w-6 h-6 text-[var(--color-amber)]" />
              </div>
              <div>
                <h4 className="font-bold text-[var(--color-navy)] text-base mb-1">
                  {Interest.title}
                </h4>
                <p className="text-xs text-[var(--color-muted)] leading-normal">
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
