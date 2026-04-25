"use client";

import { motion, useReducedMotion } from "framer-motion";

// Background 3D-mesh animat, subtil.
// • Pure CSS 3D transforms + Framer Motion — zero dependințe noi.
// • GPU-accelerated (translate3d, will-change).
// • Respectă prefers-reduced-motion.
// • pointer-events: none — nu interferă cu interacțiuni.
// • Responsive: dimensiunile blob-urilor sunt relative la viewport.

type Blob = {
  size: string;
  color: string;
  opacity: number;
  x: string[];
  y: string[];
  z: number[];
  duration: number;
  delay?: number;
};

// Paleta brand: cream, gold, gold-dark, alb
const blobs: Blob[] = [
  {
    size: "38vmax",
    color: "#E8B86D", // gold
    opacity: 0.18,
    x: ["-10%", "15%", "-5%", "-10%"],
    y: ["-20%", "10%", "30%", "-20%"],
    z: [-50, 40, -20, -50],
    duration: 26
  },
  {
    size: "32vmax",
    color: "#D4A574", // gold-dark
    opacity: 0.14,
    x: ["40%", "60%", "30%", "40%"],
    y: ["20%", "40%", "0%", "20%"],
    z: [30, -40, 20, 30],
    duration: 32,
    delay: 2
  },
  {
    size: "28vmax",
    color: "#F5EDE4", // cream
    opacity: 0.3,
    x: ["70%", "50%", "80%", "70%"],
    y: ["-10%", "30%", "20%", "-10%"],
    z: [-30, 20, -50, -30],
    duration: 38,
    delay: 4
  },
  {
    size: "36vmax",
    color: "#FBF3E9", // cream lighter
    opacity: 0.22,
    x: ["20%", "-10%", "25%", "20%"],
    y: ["60%", "40%", "70%", "60%"],
    z: [20, -30, 40, 20],
    duration: 44,
    delay: 1
  },
  {
    size: "24vmax",
    color: "#E8B86D", // gold accent
    opacity: 0.12,
    x: ["85%", "65%", "90%", "85%"],
    y: ["70%", "50%", "80%", "70%"],
    z: [-40, 10, -20, -40],
    duration: 50,
    delay: 3
  }
];

export default function AnimatedMesh({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        perspective: "1200px",
        perspectiveOrigin: "50% 50%"
      }}
    >
      <div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d" }}
      >
        {blobs.map((b, i) => (
          <motion.div
            key={i}
            initial={{
              x: b.x[0],
              y: b.y[0],
              z: b.z[0],
              opacity: 0
            }}
            animate={
              reduce
                ? { opacity: b.opacity }
                : {
                    x: b.x,
                    y: b.y,
                    z: b.z,
                    opacity: b.opacity
                  }
            }
            transition={
              reduce
                ? { duration: 1.4, ease: "easeOut" }
                : {
                    duration: b.duration,
                    delay: b.delay ?? 0,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: [0.42, 0, 0.58, 1], // subtle ease-in-out — organic "breath"
                    opacity: { duration: 1.8, ease: "easeOut" }
                  }
            }
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: b.size,
              height: b.size,
              borderRadius: "50%",
              background: `radial-gradient(circle at 30% 30%, ${b.color} 0%, transparent 65%)`,
              filter: "blur(60px)",
              willChange: "transform, opacity",
              transform: "translate3d(0,0,0)"
            }}
          />
        ))}
      </div>
    </div>
  );
}
