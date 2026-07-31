import React from "react";
import { Mail, Copy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function ContactSection() {
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ameenbashanawaz.123@gmail.com");
  };

  return (
    <section id="contact" className="space-y-12 pb-24">
      <div className="reveal">
        <h2 className="font-mono text-xs font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase mb-2">
          06 / Contact
        </h2>
        <h3 className="font-fraunces text-4xl font-extrabold text-[var(--foreground)] uppercase tracking-tighter">
          Get In Touch
        </h3>
        <div className="w-full h-px bg-[var(--border-line)] mt-6"></div>
      </div>

      <div className="bg-[var(--foreground)] text-[var(--background)] p-10 md:p-16 brutalist-border flex flex-col md:flex-row items-center justify-between gap-12 reveal relative overflow-hidden group">
        <div className="max-w-md relative z-10">
          <h3 className="font-mono text-4xl md:text-5xl font-extrabold mb-6 uppercase tracking-tighter">
            Let's Build.
          </h3>
          <p className="text-[var(--background)] opacity-80 text-sm leading-relaxed mb-10 font-mono tracking-wide">
            Currently seeking opportunities in quantitative development, software
            engineering, and ML infrastructure. My inbox is always open.
          </p>

          <div className="flex gap-4">
            <a
              href="https://github.com/AmeenBasha-git"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-transparent border-2 border-[var(--background)] flex items-center justify-center hover:bg-[var(--background)] hover:text-[var(--foreground)] transition-colors"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/ameen-basha/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-transparent border-2 border-[var(--background)] flex items-center justify-center hover:bg-[var(--background)] hover:text-[var(--foreground)] transition-colors"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href="mailto:ameenbashanawaz.123@gmail.com"
              className="w-12 h-12 bg-transparent border-2 border-[var(--background)] flex items-center justify-center hover:bg-[var(--background)] hover:text-[var(--foreground)] transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="relative z-10 w-full md:w-auto">
          <div className="bg-[var(--background)] p-2 border-2 border-[var(--background)] flex items-center shadow-lg group-hover:-translate-y-1 transition-transform duration-500">
            <div className="px-6 py-4 font-mono text-sm text-[var(--foreground)] font-bold tracking-widest overflow-hidden text-ellipsis whitespace-nowrap max-w-[200px] md:max-w-none">
              ameenbashanawaz.123@gmail.com
            </div>
            <button
              onClick={handleCopyEmail}
              className="bg-[var(--foreground)] text-[var(--background)] border-2 border-[var(--foreground)] px-6 py-4 font-bold text-sm hover:bg-[var(--background)] hover:text-[var(--foreground)] transition-colors flex items-center gap-3 uppercase font-mono tracking-widest"
            >
              <Copy className="w-4 h-4" /> Copy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
