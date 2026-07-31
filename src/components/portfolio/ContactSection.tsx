import React from "react";
import { Mail, Copy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function ContactSection() {
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("contact@ameen.basha");
  };

  return (
    <section id="contact" className="space-y-12 pb-24">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-widest text-[var(--color-amber)] uppercase mb-2">
          06 / Contact
        </h2>
        <h3 className="font-fraunces text-3xl font-bold text-[var(--color-navy)]">
          Get In Touch
        </h3>
        <div className="w-full h-px bg-[var(--color-border)] mt-4"></div>
      </div>

      <div className="bg-[var(--color-navy)] text-white p-10 md:p-16 rounded-3xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-12 reveal relative overflow-hidden">
        {/* Decorative abstract shape */}
        <div className="absolute -right-20 -top-20 w-64 h-64 border border-amber-400/20 rounded-full"></div>
        <div className="absolute -right-10 -top-10 w-48 h-48 border border-amber-400/20 rounded-full"></div>

        <div className="max-w-md relative z-10">
          <h3 className="font-fraunces text-4xl font-bold mb-4">
            Let&apos;s build something exceptional.
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-8">
            Currently seeking opportunities in quantitative development, software
            engineering, and ML infrastructure. My inbox is always open for
            exciting discussions.
          </p>

          <div className="flex gap-4">
            <a
              href="#"
              className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-[var(--color-amber)] hover:text-white hover:border-[var(--color-amber)] transition-all"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-[var(--color-amber)] hover:text-white hover:border-[var(--color-amber)] transition-all"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href="mailto:contact@ameen.basha"
              className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-[var(--color-amber)] hover:text-white hover:border-[var(--color-amber)] transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="relative z-10 w-full md:w-auto">
          <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/20 flex items-center shadow-lg">
            <div className="px-5 py-3 font-mono text-sm text-white font-semibold">
              contact@ameen.basha
            </div>
            <button
              onClick={handleCopyEmail}
              className="bg-[var(--color-amber)] text-white px-5 py-3 font-bold text-sm rounded-xl hover:bg-amber-600 transition-colors flex items-center gap-2 shadow"
            >
              <Copy className="w-4 h-4" /> Copy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
