"use client";

import React, { useMemo } from "react";
import {
  SittingKitten,
  PlayfulKitten,
  SanrioKitty,
  SanrioKittyWithHeart,
  SleepyKitten,
  PawPrint,
  HeartIcon,
  Sparkle,
} from "./KittenSVGs";

interface DecoItem {
  id: number;
  Component: React.ComponentType<{ className?: string }>;
  style: React.CSSProperties;
}

export default function FloatingDecorations() {
  const decorations = useMemo<DecoItem[]>(() => {
    const kittens = [
      SittingKitten,
      PlayfulKitten,
      SanrioKitty,
      SanrioKittyWithHeart,
      SleepyKitten,
    ];
    const smalls = [PawPrint, HeartIcon, Sparkle];
    const items: DecoItem[] = [];

    // Place kittens at specific positions around the edges
    const kittenPositions = [
      { top: "5%", left: "3%", size: "clamp(60px, 12vw, 110px)" },
      { top: "8%", right: "4%", size: "clamp(55px, 10vw, 100px)" },
      { bottom: "12%", left: "5%", size: "clamp(50px, 11vw, 95px)" },
      { bottom: "8%", right: "3%", size: "clamp(55px, 10vw, 100px)" },
      { top: "45%", left: "2%", size: "clamp(45px, 9vw, 85px)" },
      { top: "40%", right: "2%", size: "clamp(50px, 10vw, 90px)" },
      { top: "70%", left: "6%", size: "clamp(45px, 8vw, 80px)" },
      { top: "25%", right: "5%", size: "clamp(40px, 8vw, 75px)" },
    ];

    const animations = ["float", "floatSlow", "floatReverse"];

    kittenPositions.forEach((pos, i) => {
      const anim = animations[i % animations.length];
      const delay = i * 0.7;
      const duration = 4 + (i % 3) * 2;
      const { size, ...position } = pos;

      items.push({
        id: i,
        Component: kittens[i % kittens.length],
        style: {
          position: "fixed" as const,
          ...position,
          width: size,
          height: size,
          animation: `${anim} ${duration}s ease-in-out ${delay}s infinite`,
          zIndex: 1,
          opacity: 0.7,
          pointerEvents: "none" as const,
          filter: "drop-shadow(0 2px 8px rgba(221, 160, 221, 0.2))",
        },
      });
    });

    // Scatter small decorations
    const smallPositions = [
      { top: "15%", left: "20%" },
      { top: "10%", left: "45%" },
      { top: "20%", right: "20%" },
      { top: "55%", left: "15%" },
      { top: "65%", right: "15%" },
      { top: "80%", left: "25%" },
      { top: "85%", right: "25%" },
      { top: "35%", left: "10%" },
      { top: "50%", right: "8%" },
      { bottom: "5%", left: "40%" },
      { top: "30%", left: "30%" },
      { top: "75%", right: "30%" },
    ];

    const colors = ["#FFB6C1", "#DDA0DD", "#D8BFD8", "#FFC0CB", "#C9A0DC", "#FF91A4"];

    smallPositions.forEach((pos, i) => {
      const delay = i * 0.5 + 0.3;
      const duration = 3 + (i % 4) * 1.5;
      const isSparkle = i % 3 === 2;

      items.push({
        id: 100 + i,
        Component: smalls[i % smalls.length],
        style: {
          position: "fixed" as const,
          ...pos,
          width: isSparkle ? "clamp(14px, 3vw, 24px)" : "clamp(18px, 4vw, 30px)",
          height: isSparkle ? "clamp(14px, 3vw, 24px)" : "clamp(18px, 4vw, 30px)",
          color: colors[i % colors.length],
          animation: isSparkle
            ? `sparkle ${duration}s ease-in-out ${delay}s infinite`
            : `${animations[i % animations.length]} ${duration}s ease-in-out ${delay}s infinite`,
          zIndex: 1,
          pointerEvents: "none" as const,
          opacity: 0.5,
        },
      });
    });

    return items;
  }, []);

  return (
    <>
      {decorations.map(({ id, Component, style }) => (
        <div key={id} style={style}>
          <Component className="w-full h-full" />
        </div>
      ))}
    </>
  );
}
