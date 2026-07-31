import React from "react";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[var(--background)] overflow-hidden">
      {/* Scanlines */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay" 
        style={{
          backgroundImage: 'linear-gradient(transparent 50%, rgba(255, 255, 255, 0.5) 50%)',
          backgroundSize: '100% 4px',
        }}
      ></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
        <div 
          className="w-[200vw] h-[200vh]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #fff 1px, transparent 1px),
              linear-gradient(to bottom, #fff 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
            transform: 'perspective(1000px) rotateX(60deg) translateY(0)',
            animation: 'ab-grid-pan 20s linear infinite'
          }}
        ></div>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_100%)] opacity-90"></div>
    </div>
  );
}
