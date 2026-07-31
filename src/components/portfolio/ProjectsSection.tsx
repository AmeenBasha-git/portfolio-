import React from "react";
import { Wallet, Activity, ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";

export default function ProjectsSection() {
  return (
    <section id="projects" className="space-y-12">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase mb-2">
          02 / Projects
        </h2>
        <h3 className="font-fraunces text-4xl font-extrabold text-[var(--foreground)] uppercase tracking-tighter">
          Featured Work
        </h3>
        <div className="w-full h-px bg-[var(--border-line)] mt-6"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Project 1 */}
        <div className="group reveal flex flex-col bg-[var(--surface-secondary)] brutalist-border p-8 hover:bg-[var(--foreground)] transition-colors duration-500">
          <div className="aspect-video bg-[var(--background)] border border-[var(--border-line)] group-hover:border-[var(--background)] mb-6 relative overflow-hidden flex items-center justify-center">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            ></div>
            <Wallet className="w-16 h-16 text-[var(--foreground)] opacity-50 group-hover:scale-110 transition-transform duration-700" />
          </div>
          <h3 className="font-mono text-2xl font-bold text-[var(--foreground)] group-hover:text-[var(--background)] mb-4 tracking-tighter uppercase">
            Mystos
          </h3>
          <p className="text-[var(--text-body)] group-hover:text-[var(--background)] group-hover:opacity-80 text-sm leading-relaxed mb-8 flex-grow font-mono">
            A secure cryptocurrency wallet integrating Zero-Knowledge proofs
            (ZK-SNARKs) with on-device machine learning for private, intelligent
            transaction inference and anomaly detection.
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {["React", "Rust", "ZK-SNARKs", "ML"].map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs font-bold px-3 py-1 bg-[var(--background)] border border-[var(--border-line)] text-[var(--foreground)] group-hover:bg-[var(--foreground)] group-hover:text-[var(--background)] group-hover:border-[var(--background)] uppercase tracking-widest"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-6 pt-6 border-t border-[var(--border-line)] group-hover:border-[var(--background)]">
            <a
              href="#"
              className="flex items-center gap-2 text-sm font-bold text-[var(--foreground)] group-hover:text-[var(--background)] transition-colors uppercase tracking-widest font-mono"
            >
              <GithubIcon className="w-4 h-4" /> Code
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-sm font-bold text-[var(--foreground)] group-hover:text-[var(--background)] transition-colors uppercase tracking-widest font-mono"
            >
              <ExternalLink className="w-4 h-4" /> Live
            </a>
          </div>
        </div>

        {/* Project 2 */}
        <div
          className="group reveal flex flex-col bg-[var(--surface-secondary)] brutalist-border p-8 hover:bg-[var(--foreground)] transition-colors duration-500"
          style={{ transitionDelay: "100ms" }}
        >
          <div className="aspect-video bg-[var(--background)] border border-[var(--border-line)] group-hover:border-[var(--background)] mb-6 relative overflow-hidden flex items-center justify-center">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            ></div>
            <Activity className="w-16 h-16 text-[var(--foreground)] opacity-50 group-hover:scale-110 transition-transform duration-700" />
          </div>
          <h3 className="font-mono text-2xl font-bold text-[var(--foreground)] group-hover:text-[var(--background)] mb-4 tracking-tighter uppercase">
            Algorithmic Trading
          </h3>
          <p className="text-[var(--text-body)] group-hover:text-[var(--background)] group-hover:opacity-80 text-sm leading-relaxed mb-8 flex-grow font-mono">
            A quantitative framework for strategy backtesting, options Greeks
            calculation, and risk metric evaluation (Sharpe, Max Drawdown)
            utilizing high-frequency market data.
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {["Python", "Pandas", "NumPy", "Quant"].map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs font-bold px-3 py-1 bg-[var(--background)] border border-[var(--border-line)] text-[var(--foreground)] group-hover:bg-[var(--foreground)] group-hover:text-[var(--background)] group-hover:border-[var(--background)] uppercase tracking-widest"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-6 pt-6 border-t border-[var(--border-line)] group-hover:border-[var(--background)]">
            <a
              href="#"
              className="flex items-center gap-2 text-sm font-bold text-[var(--foreground)] group-hover:text-[var(--background)] transition-colors uppercase tracking-widest font-mono"
            >
              <GithubIcon className="w-4 h-4" /> Code
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
