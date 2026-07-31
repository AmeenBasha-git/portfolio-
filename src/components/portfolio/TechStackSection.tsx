import React from "react";
import { Terminal, Layers, BrainCircuit, Database, LineChart } from "lucide-react";

export default function TechStackSection() {
  return (
    <section id="tech" className="space-y-12 relative">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase mb-2">
          04 / Tech Stack
        </h2>
        <h3 className="font-fraunces text-4xl font-extrabold text-[var(--foreground)] uppercase tracking-tighter">
          Technologies & Tools
        </h3>
        <div className="w-full h-px bg-[var(--border-line)] mt-6"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-px bg-[var(--border-line)] border border-[var(--border-line)] brutalist-border">
        {[
          {
            cat: "Languages",
            icon: Terminal,
            items: ["Python", "Java", "SQL", "TypeScript", "C++"],
          },
          {
            cat: "Frontend",
            icon: Layers,
            items: ["React", "Next.js", "Tailwind CSS"],
          },
          {
            cat: "Backend & DB",
            icon: Database,
            items: ["Spring", "PostgreSQL", "Redis", "Docker"],
          },
          {
            cat: "AI & ML",
            icon: BrainCircuit,
            items: ["Agentic AI", "Machine Learning", "PyTorch", "Pandas"],
          },
          {
            cat: "Tools",
            icon: LineChart,
            items: ["Git", "AWS", "CI/CD"],
          },
        ].flatMap((category, cIdx) =>
          category.items.map((item, iIdx) => (
            <div
              key={`${cIdx}-${iIdx}`}
              className="bg-[var(--surface-secondary)] p-6 flex flex-col justify-center items-center text-center group hover:bg-[var(--foreground)] transition-colors duration-300 reveal"
              style={{ transitionDelay: `${(cIdx * 2 + iIdx) * 30}ms` }}
            >
              <category.icon className="w-6 h-6 text-[var(--foreground)] group-hover:text-[var(--background)] mb-4" />
              <div className="font-mono text-xs font-bold text-[var(--foreground)] group-hover:text-[var(--background)] uppercase tracking-widest">
                {item}
              </div>
              <div className="text-[10px] font-bold text-[var(--text-muted)] group-hover:text-[var(--background)] group-hover:opacity-70 uppercase mt-2 tracking-widest">
                {category.cat}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
