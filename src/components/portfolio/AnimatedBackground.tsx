import React from "react";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Stock Trend Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Navy Trend Line */}
        <svg
          className="absolute top-1/4 w-[200%] h-[40vh] opacity-[0.08]"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          style={{ animation: "ab-wave-scroll 40s linear infinite" }}
        >
          <defs>
            <linearGradient id="trend-navy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-navy)" stopOpacity="1" />
              <stop offset="100%" stopColor="var(--color-navy)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            fill="url(#trend-navy)"
            d="M0,80 L20,75 L50,85 L80,60 L110,70 L140,45 L170,50 L200,30 L230,40 L260,20 L290,25 L320,10 L350,30 L380,15 L410,45 L440,60 L470,50 L500,80 L520,75 L550,85 L580,60 L610,70 L640,45 L670,50 L700,30 L730,40 L760,20 L790,25 L820,10 L850,30 L880,15 L910,45 L940,60 L970,50 L1000,80 L1000,100 L0,100 Z"
          />
          <path
            fill="none"
            stroke="var(--color-navy)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            d="M0,80 L20,75 L50,85 L80,60 L110,70 L140,45 L170,50 L200,30 L230,40 L260,20 L290,25 L320,10 L350,30 L380,15 L410,45 L440,60 L470,50 L500,80 L520,75 L550,85 L580,60 L610,70 L640,45 L670,50 L700,30 L730,40 L760,20 L790,25 L820,10 L850,30 L880,15 L910,45 L940,60 L970,50 L1000,80"
          />
        </svg>

        {/* Amber Trend Line (Slower, behind) */}
        <svg
          className="absolute top-[20%] w-[200%] h-[45vh] opacity-[0.05]"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          style={{ animation: "ab-wave-scroll 60s linear infinite" }}
        >
          <defs>
            <linearGradient id="trend-amber" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-amber)" stopOpacity="1" />
              <stop offset="100%" stopColor="var(--color-amber)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            fill="url(#trend-amber)"
            d="M0,90 L30,80 L60,95 L90,70 L120,80 L150,50 L180,60 L210,40 L240,45 L270,25 L300,35 L330,15 L360,20 L390,40 L420,30 L450,70 L480,85 L500,90 L530,80 L560,95 L590,70 L620,80 L650,50 L680,60 L710,40 L740,45 L770,25 L800,35 L830,15 L860,20 L890,40 L920,30 L950,70 L980,85 L1000,90 L1000,100 L0,100 Z"
          />
          <path
            fill="none"
            stroke="var(--color-amber)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            d="M0,90 L30,80 L60,95 L90,70 L120,80 L150,50 L180,60 L210,40 L240,45 L270,25 L300,35 L330,15 L360,20 L390,40 L420,30 L450,70 L480,85 L500,90 L530,80 L560,95 L590,70 L620,80 L650,50 L680,60 L710,40 L740,45 L770,25 L800,35 L830,15 L860,20 L890,40 L920,30 L950,70 L980,85 L1000,90"
          />
        </svg>
      </div>

      {/* Vertical Data Streams */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`stream-${i}`}
            className="absolute bg-gradient-to-b from-transparent via-[var(--color-amber)] to-transparent"
            style={{
              width: "1px",
              height: "30vh",
              left: `${10 + i * 11}%`,
              top: "-30vh",
              opacity: 0.5,
              animation: `ab-stream-drop ${5 + (i % 4)}s linear infinite`,
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
      </div>

      {/* Fluid Morphing Waves */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none opacity-[0.25]">
        <svg
          className="absolute bottom-0 w-[200%] h-[35vh]"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          style={{ animation: "ab-wave-scroll 15s linear infinite" }}
        >
          <path fill="var(--color-navy)" opacity="0.5">
            <animate
              attributeName="d"
              dur="8s"
              repeatCount="indefinite"
              values="
                M0,60 C150,100 350,0 500,60 C650,100 850,0 1000,60 L1000,100 L0,100 Z;
                M0,60 C150,0 350,100 500,60 C650,0 850,100 1000,60 L1000,100 L0,100 Z;
                M0,60 C150,100 350,0 500,60 C650,100 850,0 1000,60 L1000,100 L0,100 Z
              "
            />
          </path>
        </svg>

        <svg
          className="absolute bottom-0 w-[200%] h-[40vh]"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          style={{ animation: "ab-wave-scroll 25s linear infinite reverse" }}
        >
          <path fill="var(--color-amber)" opacity="0.3">
            <animate
              attributeName="d"
              dur="12s"
              repeatCount="indefinite"
              values="
                M0,50 C200,0 300,100 500,50 C700,0 800,100 1000,50 L1000,100 L0,100 Z;
                M0,50 C200,100 300,0 500,50 C700,100 800,0 1000,50 L1000,100 L0,100 Z;
                M0,50 C200,0 300,100 500,50 C700,0 800,100 1000,50 L1000,100 L0,100 Z
              "
            />
          </path>
        </svg>

        <svg
          className="absolute bottom-0 w-[200%] h-[30vh]"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          style={{ animation: "ab-wave-scroll 18s linear infinite" }}
        >
          <path fill="var(--color-navy)" opacity="0.8">
            <animate
              attributeName="d"
              dur="10s"
              repeatCount="indefinite"
              values="
                M0,70 C150,110 350,30 500,70 C650,110 850,30 1000,70 L1000,100 L0,100 Z;
                M0,70 C150,30 350,110 500,70 C650,30 850,110 1000,70 L1000,100 L0,100 Z;
                M0,70 C150,110 350,30 500,70 C650,110 850,30 1000,70 L1000,100 L0,100 Z
              "
            />
          </path>
        </svg>
      </div>

      {/* Soft Ambient Mesh */}
      <div
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[var(--color-navy)] opacity-[0.03] rounded-full blur-[120px]"
        style={{ animation: "ab-float-slow 20s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[var(--color-amber)] opacity-[0.03] rounded-full blur-[120px]"
        style={{ animation: "ab-float-slow 25s ease-in-out infinite reverse" }}
      />


    </div>
  );
}
