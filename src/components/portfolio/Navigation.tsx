import React from "react";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/80 backdrop-blur-md border-b brutalist-border py-4 px-6 md:px-12 flex justify-between items-center">
      <div className="font-fraunces font-extrabold text-2xl text-[var(--foreground)] tracking-tighter uppercase">AB.</div>
      <div className="hidden md:flex space-x-8 text-xs font-mono font-bold uppercase tracking-widest text-[var(--text-body)]">
        {["About", "Experience", "Projects", "Tech", "Education", "Contact"].map(
          (item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-[var(--foreground)] transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-[var(--foreground)] transition-all group-hover:w-full"></span>
            </a>
          )
        )}
      </div>
    </nav>
  );
}
