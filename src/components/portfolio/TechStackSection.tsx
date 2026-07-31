import React from "react";
import { Terminal, Layers, BrainCircuit, Database, LineChart } from "lucide-react";

export default function TechStackSection() {
  return (
    <section id="tech" className="space-y-12 relative">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-widest text-[var(--color-amber)] uppercase mb-2">
          04 / Tech Stack
        </h2>
        <h3 className="font-fraunces text-3xl font-bold text-[var(--color-navy)]">
          Technologies & Tools
        </h3>
        <div className="w-full h-px bg-[var(--color-border)] mt-4"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {[
          {
            cat: "Languages",
            icon: Terminal,
            items: ["Python", "TypeScript", "C++", "Java"],
          },
          {
            cat: "Frontend",
            icon: Layers,
            items: ["React 19", "Next.js", "Tailwind CSS"],
          },
          {
            cat: "Data & ML",
            icon: BrainCircuit,
            items: ["PyTorch", "Pandas", "NumPy", "Scikit"],
          },
          {
            cat: "Cloud & DB",
            icon: Database,
            items: ["PostgreSQL", "Redis", "AWS", "Docker"],
          },
          {
            cat: "Quant",
            icon: LineChart,
            items: ["Backtrader", "Zipline", "CCXT"],
          },
        ].flatMap((category, cIdx) =>
          category.items.map((item, iIdx) => (
            <div
              key={`${cIdx}-${iIdx}`}
              className="bg-white/90 backdrop-blur-md border border-[var(--color-border)] p-4 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 reveal"
              style={{ transitionDelay: `${(cIdx * 2 + iIdx) * 30}ms` }}
            >
              <category.icon className="w-5 h-5 text-[var(--color-amber)] mb-2" />
              <div className="font-mono text-xs font-bold text-[var(--color-navy)]">
                {item}
              </div>
              <div className="text-[10px] font-semibold text-[var(--color-muted)] uppercase mt-1">
                {category.cat}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
