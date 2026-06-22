"use client";

import { motion } from "framer-motion";

export default function EarthVisual() {
  const rings = [
    { r: 150, opacity: 0.9, dash: "0", duration: 60 },
    { r: 130, opacity: 0.7, dash: "2 6", duration: 90 },
    { r: 108, opacity: 0.85, dash: "0", duration: 50 },
    { r: 84, opacity: 0.6, dash: "4 4", duration: 75 },
    { r: 58, opacity: 0.9, dash: "0", duration: 40 },
  ];

  // Precomputed orbit points (avoids hydration mismatch)
  const orbitPoints = [
    { cx: 310, cy: 160 },
    { cx: 85, cy: 289.9 },
    { cx: 85, cy: 30.1 },
  ];

  return (
    <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[420px] sm:w-[420px]">
      {/* Ambient glow */}
      <div className="absolute inset-0 rounded-full bg-lichen/10 blur-3xl" />

      <svg
        viewBox="0 0 320 320"
        className="relative h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="ringGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#9FC131" />
            <stop offset="100%" stopColor="#4C7C59" />
          </linearGradient>
        </defs>

        {/* Core */}
        <circle
          cx="160"
          cy="160"
          r="34"
          fill="url(#ringGradient)"
          opacity="0.95"
        />

        {/* Topographic Rings */}
        {rings.map((ring, i) => (
          <motion.circle
            key={i}
            cx="160"
            cy="160"
            r={ring.r}
            fill="none"
            stroke="url(#ringGradient)"
            strokeOpacity={ring.opacity}
            strokeWidth={i === 0 ? 1.5 : 1}
            strokeDasharray={ring.dash}
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: ring.duration,
            }}
            style={{
              transformOrigin: "160px 160px",
            }}
          />
        ))}

        {/* Abstract continent */}
        <g opacity="0.5">
          <motion.path
            d="M120 140 Q140 110 175 120 Q200 128 195 155 Q210 170 190 185 Q165 200 145 180 Q115 170 120 140 Z"
            fill="#0E1A13"
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 50,
            }}
            style={{
              transformOrigin: "160px 160px",
            }}
          />
        </g>

        {/* Orbit paths */}
        <circle
          cx="160"
          cy="160"
          r="150"
          fill="none"
          stroke="#9FC131"
          strokeOpacity="0.15"
          strokeWidth="1"
        />

        {/* Orbiting data points */}
        {orbitPoints.map((point, i) => (
          <motion.g
            key={i}
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 22 + i * 6,
            }}
            style={{
              transformOrigin: "160px 160px",
            }}
          >
            <circle
              cx={point.cx}
              cy={point.cy}
              r="4"
              fill="#BFE05A"
            />
          </motion.g>
        ))}
      </svg>

      {/* Pulse Ring */}
      <span className="absolute h-16 w-16 rounded-full border border-lichen/40 animate-pulse-ring" />
    </div>
  );
}