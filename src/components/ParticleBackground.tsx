"use client";

import { useMemo } from "react";

/**
 * Lightweight, dependency-free particle field.
 * Renders a set of blurred glowing dots that drift slowly using CSS custom
 * properties, avoiding the cost of a canvas/WebGL particle library.
 */
export function ParticleBackground({ count = 28 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const size = 2 + Math.random() * 4;
        const driftX = (Math.random() - 0.5) * 200;
        const driftY = -100 - Math.random() * 200;
        return {
          id: i,
          size,
          top: Math.random() * 100,
          left: Math.random() * 100,
          duration: 12 + Math.random() * 18,
          delay: Math.random() * 10,
          driftX,
          driftY,
          opacity: 0.2 + Math.random() * 0.5,
        };
      }),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={
            {
              width: p.size,
              height: p.size,
              top: `${p.top}%`,
              left: `${p.left}%`,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--drift-x": `${p.driftX}px`,
              "--drift-y": `${p.driftY}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
