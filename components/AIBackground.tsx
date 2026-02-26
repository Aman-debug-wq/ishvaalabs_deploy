"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion } from "framer-motion";

const PARTICLE_COUNT = 40;
const REPEL_RADIUS = 180;
const REPEL_STRENGTH = 80;

function useMousePosition() {
  const [position, setPosition] = useState({ x: -9999, y: -9999 });
  const rafRef = useRef<number | null>(null);
  const posRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    posRef.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
    setPosition(posRef.current);

    const handleMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        setPosition(posRef.current);
        rafRef.current = null;
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return position;
}

function useWindowSize() {
  const [size, setSize] = useState({ w: 1920, h: 1080 });
  useEffect(() => {
    setSize({ w: window.innerWidth, h: window.innerHeight });
    const handler = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return size;
}

function generateParticles() {
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 3,
    opacity: 0.3 + Math.random() * 0.5,
  }));
}

export default function AIBackground() {
  const [mounted, setMounted] = useState(false);
  const mouse = useMousePosition();
  const { w, h } = useWindowSize();
  const particles = useMemo(() => generateParticles(), []);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[#0a0a0f]" />
        <div
          className="absolute -left-32 -top-32 h-[600px] w-[600px] rounded-full bg-cyan-500/30 blur-[120px]"
          style={{ animation: "pulse-glow 8s ease-in-out infinite" }}
        />
        <div
          className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-violet-500/25 blur-[100px]"
          style={{ animation: "pulse-glow 10s ease-in-out infinite 2s" }}
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Base dark */}
      <div className="absolute inset-0 bg-[#0a0a0f]" />

      {/* Large gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-32 -top-32 h-[600px] w-[600px] rounded-full bg-cyan-500/30 blur-[120px]"
          style={{ animation: "pulse-glow 8s ease-in-out infinite" }}
        />
        <div
          className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-violet-500/25 blur-[100px]"
          style={{ animation: "pulse-glow 10s ease-in-out infinite 2s" }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/20 blur-[80px]"
          style={{ animation: "pulse-glow 12s ease-in-out infinite 4s" }}
        />
      </div>

      {/* Cursor-following glow */}
      <motion.div
        className="pointer-events-none absolute h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/25 blur-[100px]"
        style={{
          left: mouse.x,
          top: mouse.y,
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 150,
        }}
      />

      {/* Interactive particles - repel from cursor */}
      <div className="absolute inset-0">
        {particles.map((p) => {
          const particleX = (p.x / 100) * w;
          const particleY = (p.y / 100) * h;
          const dx = particleX - mouse.x;
          const dy = particleY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const force =
            dist < REPEL_RADIUS ? (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH : 0;
          const offsetX = force * (dx / dist);
          const offsetY = force * (dy / dist);

          return (
            <motion.div
              key={p.id}
              className="absolute rounded-full bg-cyan-400"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                opacity: p.opacity,
              }}
              animate={{
                x: offsetX,
                y: offsetY,
              }}
              transition={{
                type: "spring",
                damping: 30,
                stiffness: 200,
              }}
            />
          );
        })}
      </div>

      {/* Radial vignettes */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 100% 60% at 50% 0%, rgba(34, 211, 238, 0.15), transparent 60%),
            radial-gradient(ellipse 80% 50% at 100% 100%, rgba(139, 92, 246, 0.12), transparent 50%)
          `,
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-cyan-400/20 blur-[90px]"
        animate={{
          y: [0, 40, 0],
          x: [0, 20, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute right-1/4 top-2/3 h-56 w-56 rounded-full bg-violet-400/20 blur-[70px]"
        animate={{
          y: [0, -30, 0],
          x: [0, -15, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
