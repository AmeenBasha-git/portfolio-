import React from "react";
import { Wallet, Activity, ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";

export default function ProjectsSection() {
  return (
    <section id="projects" className="space-y-12">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-widest text-[var(--color-amber)] uppercase mb-2">
          03 / Projects
        </h2>
        <h3 className="font-fraunces text-3xl font-bold text-[var(--color-navy)]">
          Featured Software & Quant Tools
        </h3>
        <div className="w-full h-px bg-[var(--color-border)] mt-4"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Project 1 */}
        <div className="group reveal flex flex-col bg-white/90 backdrop-blur-md border border-[var(--color-border)] p-8 rounded-3xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="aspect-video bg-slate-100 rounded-2xl border border-slate-200 mb-6 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-200/50 to-amber-500/10 opacity-60 transition-opacity group-hover:opacity-100"></div>
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(var(--color-navy) 1px, transparent 1px), linear-gradient(90deg, var(--color-navy) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            ></div>
            <Wallet className="w-16 h-16 text-[var(--color-navy)] opacity-60 group-hover:scale-110 transition-transform duration-500" />
          </div>
          <h3 className="font-fraunces text-2xl font-bold text-[var(--color-navy)] mb-3 group-hover:text-[var(--color-amber)] transition-colors">
            Mystos — Zero-Knowledge AI Wallet
          </h3>
          <p className="text-[var(--color-body)] text-sm leading-relaxed mb-6 flex-grow">
            A secure cryptocurrency wallet integrating Zero-Knowledge proofs
            (ZK-SNARKs) with on-device machine learning for private, intelligent
            transaction inference and anomaly detection.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {["React", "Rust", "ZK-SNARKs", "ML"].map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs font-semibold px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-md text-[var(--color-navy)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-4 pt-2 border-t border-slate-100">
            <a
              href="#"
              className="flex items-center gap-2 text-sm font-bold text-[var(--color-navy)] hover:text-[var(--color-amber)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-sm font-bold text-[var(--color-navy)] hover:text-[var(--color-amber)] transition-colors"
            >
              <ExternalLink className="w-4 h-4" /> Live Demo
            </a>
          </div>
        </div>

        {/* Project 2 */}
        <div
          className="group reveal flex flex-col bg-white/90 backdrop-blur-md border border-[var(--color-border)] p-8 rounded-3xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          style={{ transitionDelay: "100ms" }}
        >
          <div className="aspect-video bg-slate-100 rounded-2xl border border-slate-200 mb-6 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-200/50 to-amber-500/10 opacity-60 transition-opacity group-hover:opacity-100"></div>
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(var(--color-navy) 1px, transparent 1px), linear-gradient(90deg, var(--color-navy) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            ></div>
            <Activity className="w-16 h-16 text-[var(--color-navy)] opacity-60 group-hover:scale-110 transition-transform duration-500" />
          </div>
          <h3 className="font-fraunces text-2xl font-bold text-[var(--color-navy)] mb-3 group-hover:text-[var(--color-amber)] transition-colors">
            Algorithmic Trading & Analytics
          </h3>
          <p className="text-[var(--color-body)] text-sm leading-relaxed mb-6 flex-grow">
            A quantitative framework for strategy backtesting, options Greeks
            calculation, and risk metric evaluation (Sharpe, Max Drawdown)
            utilizing high-frequency market data.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {["Python", "Pandas", "NumPy", "Backtesting"].map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs font-semibold px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-md text-[var(--color-navy)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-4 pt-2 border-t border-slate-100">
            <a
              href="#"
              className="flex items-center gap-2 text-sm font-bold text-[var(--color-navy)] hover:text-[var(--color-amber)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
