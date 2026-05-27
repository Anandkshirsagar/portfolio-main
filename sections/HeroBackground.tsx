"use client";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-10 dark:bg-bg overflow-hidden pointer-events-none">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1200 800"
        className="opacity-40 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* GRID */}
          <pattern
            id="grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="1"
            />
          </pattern>

          {/* GLOW */}
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Grid background */}
        <rect width="100%" height="100%" fill="transparent" />

        {/* Moving signal line */}
        <path
          d="M0 400 C 300 200, 900 600, 1200 400"
          stroke="#6366f1"
          strokeWidth="2"
          fill="none"
          strokeDasharray="8 8"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="100"
            dur="4s"
            repeatCount="indefinite"
          />
        </path>

        {/* Traveling pulse */}
        <circle r="6" fill="#6366f1">
          <animateMotion
            dur="4s"
            repeatCount="indefinite"
            path="M0 400 C 300 200, 900 600, 1200 400"
          />
        </circle>

        {/* Ambient glow */}
        <circle cx="600" cy="400" r="200" fill="url(#glow)">
          <animate
            attributeName="r"
            values="180;220;180"
            dur="6s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </div>
  );
}