"use client";

import React, { useMemo } from "react";

export default function FallingHearts() {
  const hearts = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => {
      const left = Math.random() * 100;
      const delay = Math.random() * 5;
      const duration = 4 + Math.random() * 6;
      const size = 12 + Math.random() * 24;
      const colors = ["#FFB6C1", "#FFC0CB", "#DDA0DD", "#D8BFD8", "#FFD1DC", "#FF91A4", "#E6E6FA"];
      const color = colors[i % colors.length];
      const opacity = 0.4 + Math.random() * 0.5;

      return { id: i, left, delay, duration, size, color, opacity };
    });
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 5,
        overflow: "hidden",
      }}
    >
      {hearts.map((h) => (
        <div
          key={h.id}
          style={{
            position: "absolute",
            left: `${h.left}%`,
            top: "-5%",
            animation: `fall ${h.duration}s linear ${h.delay}s infinite`,
            opacity: h.opacity,
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 35 C20 35 5 25 5 15 C5 9 9 5 15 5 C18 5 20 7 20 7 C20 7 22 5 25 5 C31 5 35 9 35 15 C35 25 20 35 20 35Z"
              fill={h.color}
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
