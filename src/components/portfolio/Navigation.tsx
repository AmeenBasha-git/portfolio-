import React from "react";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-[var(--color-border)] py-4 px-6 md:px-12 flex justify-between items-center shadow-sm">
      <div className="font-fraunces font-bold text-xl text-[var(--color-navy)] tracking-tight">AB.</div>
      <div className="hidden md:flex space-x-6 text-sm font-semibold text-[var(--color-body)]">
        {["About", "Experience", "Projects", "Tech", "Education", "Contact"].map(
          (item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-[var(--color-amber)] transition-colors"
            >
              {item}
            </a>
          )
        )}
      </div>
    </nav>
  );
}
