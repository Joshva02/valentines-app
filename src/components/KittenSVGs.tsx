"use client";

import React from "react";

export function SittingKitten({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="60" cy="78" rx="28" ry="24" fill="#FFD1DC" />
      {/* Head */}
      <circle cx="60" cy="45" r="22" fill="#FFC0CB" />
      {/* Left ear */}
      <polygon points="42,30 35,10 50,25" fill="#FFC0CB" />
      <polygon points="44,28 39,15 49,26" fill="#FFB6C1" />
      {/* Right ear */}
      <polygon points="78,30 85,10 70,25" fill="#FFC0CB" />
      <polygon points="76,28 81,15 71,26" fill="#FFB6C1" />
      {/* Eyes */}
      <ellipse cx="52" cy="43" rx="4" ry="4.5" fill="#5a3d5c" />
      <ellipse cx="68" cy="43" rx="4" ry="4.5" fill="#5a3d5c" />
      <circle cx="53.5" cy="41.5" r="1.5" fill="white" />
      <circle cx="69.5" cy="41.5" r="1.5" fill="white" />
      {/* Nose */}
      <ellipse cx="60" cy="50" rx="2.5" ry="2" fill="#DDA0DD" />
      {/* Mouth */}
      <path d="M57 52 Q60 56 63 52" stroke="#DDA0DD" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Whiskers */}
      <line x1="35" y1="47" x2="48" y2="49" stroke="#D8BFD8" strokeWidth="0.8" />
      <line x1="35" y1="51" x2="48" y2="51" stroke="#D8BFD8" strokeWidth="0.8" />
      <line x1="72" y1="49" x2="85" y2="47" stroke="#D8BFD8" strokeWidth="0.8" />
      <line x1="72" y1="51" x2="85" y2="51" stroke="#D8BFD8" strokeWidth="0.8" />
      {/* Blush */}
      <ellipse cx="45" cy="50" rx="5" ry="3" fill="#FFB6C1" opacity="0.5" />
      <ellipse cx="75" cy="50" rx="5" ry="3" fill="#FFB6C1" opacity="0.5" />
      {/* Tail */}
      <path d="M88 80 Q105 65 95 50" stroke="#FFC0CB" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* Paws */}
      <ellipse cx="45" cy="98" rx="8" ry="5" fill="#FFC0CB" />
      <ellipse cx="75" cy="98" rx="8" ry="5" fill="#FFC0CB" />
    </svg>
  );
}

export function PlayfulKitten({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body tilted */}
      <ellipse cx="55" cy="75" rx="25" ry="20" fill="#E6E6FA" transform="rotate(-10 55 75)" />
      {/* Head */}
      <circle cx="60" cy="42" r="20" fill="#D8BFD8" />
      {/* Ears */}
      <polygon points="44,28 36,8 52,22" fill="#D8BFD8" />
      <polygon points="46,26 40,13 51,23" fill="#DDA0DD" />
      <polygon points="76,28 84,8 68,22" fill="#D8BFD8" />
      <polygon points="74,26 80,13 69,23" fill="#DDA0DD" />
      {/* Eyes - happy/closed */}
      <path d="M50 40 Q54 36 58 40" stroke="#5a3d5c" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M62 40 Q66 36 70 40" stroke="#5a3d5c" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <ellipse cx="60" cy="46" rx="2" ry="1.5" fill="#C9A0DC" />
      {/* Mouth - big smile */}
      <path d="M55 48 Q60 54 65 48" stroke="#C9A0DC" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Blush */}
      <ellipse cx="47" cy="46" rx="4" ry="2.5" fill="#FFB6C1" opacity="0.4" />
      <ellipse cx="73" cy="46" rx="4" ry="2.5" fill="#FFB6C1" opacity="0.4" />
      {/* Paw reaching up */}
      <ellipse cx="82" cy="60" rx="7" ry="5" fill="#D8BFD8" transform="rotate(-30 82 60)" />
      {/* Tail curled */}
      <path d="M30 78 Q15 60 25 45 Q30 38 35 42" stroke="#D8BFD8" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* Back paws */}
      <ellipse cx="42" cy="92" rx="7" ry="4.5" fill="#D8BFD8" />
      <ellipse cx="68" cy="92" rx="7" ry="4.5" fill="#D8BFD8" />
      {/* Little heart above */}
      <path d="M85 35 C85 32 88 30 90 32 C92 30 95 32 95 35 C95 39 90 42 90 42 C90 42 85 39 85 35Z" fill="#FFB6C1" opacity="0.7" />
    </svg>
  );
}

export function SanrioKitty({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Head - round like Sanrio style */}
      <circle cx="60" cy="55" r="30" fill="white" stroke="#FFD1DC" strokeWidth="1" />
      {/* Left ear */}
      <polygon points="38,30 28,8 48,22" fill="white" stroke="#FFD1DC" strokeWidth="1" />
      {/* Right ear */}
      <polygon points="82,30 92,8 72,22" fill="white" stroke="#FFD1DC" strokeWidth="1" />
      {/* Bow - signature Sanrio */}
      <ellipse cx="88" cy="28" rx="12" ry="8" fill="#FFB6C1" transform="rotate(-15 88 28)" />
      <ellipse cx="95" cy="22" rx="10" ry="7" fill="#FF91A4" transform="rotate(15 95 22)" />
      <circle cx="90" cy="26" r="3" fill="#DDA0DD" />
      {/* Eyes - simple dots like Sanrio */}
      <ellipse cx="48" cy="52" rx="3" ry="3.5" fill="#5a3d5c" />
      <ellipse cx="72" cy="52" rx="3" ry="3.5" fill="#5a3d5c" />
      {/* Nose */}
      <ellipse cx="60" cy="60" rx="3" ry="2" fill="#FFB6C1" />
      {/* Whiskers */}
      <line x1="25" y1="55" x2="43" y2="58" stroke="#D8BFD8" strokeWidth="1" />
      <line x1="25" y1="60" x2="43" y2="60" stroke="#D8BFD8" strokeWidth="1" />
      <line x1="25" y1="65" x2="43" y2="62" stroke="#D8BFD8" strokeWidth="1" />
      <line x1="77" y1="58" x2="95" y2="55" stroke="#D8BFD8" strokeWidth="1" />
      <line x1="77" y1="60" x2="95" y2="60" stroke="#D8BFD8" strokeWidth="1" />
      <line x1="77" y1="62" x2="95" y2="65" stroke="#D8BFD8" strokeWidth="1" />
      {/* Body - simple dress */}
      <ellipse cx="60" cy="95" rx="22" ry="18" fill="#FFD1DC" />
      {/* Flower on dress */}
      <circle cx="55" cy="90" r="3" fill="#DDA0DD" opacity="0.6" />
      <circle cx="65" cy="88" r="2" fill="#E6E6FA" opacity="0.6" />
    </svg>
  );
}

export function SanrioKittyWithHeart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Head */}
      <circle cx="60" cy="50" r="28" fill="white" stroke="#E6E6FA" strokeWidth="1" />
      {/* Ears */}
      <polygon points="38,28 30,6 50,20" fill="white" stroke="#E6E6FA" strokeWidth="1" />
      <polygon points="82,28 90,6 70,20" fill="white" stroke="#E6E6FA" strokeWidth="1" />
      {/* Bow on left */}
      <ellipse cx="32" cy="24" rx="10" ry="7" fill="#DDA0DD" transform="rotate(15 32 24)" />
      <ellipse cx="26" cy="18" rx="9" ry="6" fill="#C9A0DC" transform="rotate(-10 26 18)" />
      <circle cx="30" cy="22" r="2.5" fill="#FFD1DC" />
      {/* Eyes */}
      <ellipse cx="48" cy="48" rx="2.5" ry="3" fill="#5a3d5c" />
      <ellipse cx="72" cy="48" rx="2.5" ry="3" fill="#5a3d5c" />
      <circle cx="49" cy="47" r="1" fill="white" />
      <circle cx="73" cy="47" r="1" fill="white" />
      {/* Nose */}
      <ellipse cx="60" cy="55" rx="2.5" ry="1.8" fill="#DDA0DD" />
      {/* Whiskers */}
      <line x1="28" y1="50" x2="44" y2="53" stroke="#D8BFD8" strokeWidth="0.8" />
      <line x1="28" y1="55" x2="44" y2="55" stroke="#D8BFD8" strokeWidth="0.8" />
      <line x1="76" y1="53" x2="92" y2="50" stroke="#D8BFD8" strokeWidth="0.8" />
      <line x1="76" y1="55" x2="92" y2="55" stroke="#D8BFD8" strokeWidth="0.8" />
      {/* Blush */}
      <ellipse cx="42" cy="55" rx="4" ry="2" fill="#FFB6C1" opacity="0.35" />
      <ellipse cx="78" cy="55" rx="4" ry="2" fill="#FFB6C1" opacity="0.35" />
      {/* Body */}
      <ellipse cx="60" cy="92" rx="20" ry="16" fill="#E6E6FA" />
      {/* Arms holding heart */}
      <ellipse cx="38" cy="85" rx="5" ry="8" fill="white" transform="rotate(20 38 85)" />
      <ellipse cx="82" cy="85" rx="5" ry="8" fill="white" transform="rotate(-20 82 85)" />
      {/* Heart being held */}
      <path d="M50 82 C50 76 55 73 60 77 C65 73 70 76 70 82 C70 90 60 96 60 96 C60 96 50 90 50 82Z" fill="#FFB6C1" />
    </svg>
  );
}

export function SleepyKitten({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body - lying down */}
      <ellipse cx="60" cy="70" rx="35" ry="18" fill="#FFD1DC" />
      {/* Head resting */}
      <circle cx="35" cy="52" r="18" fill="#FFC0CB" />
      {/* Ears */}
      <polygon points="22,40 16,22 30,35" fill="#FFC0CB" />
      <polygon points="24,38 20,26 29,35" fill="#FFB6C1" />
      <polygon points="48,40 54,22 40,35" fill="#FFC0CB" />
      <polygon points="46,38 50,26 41,35" fill="#FFB6C1" />
      {/* Closed eyes - sleeping */}
      <path d="M27 50 Q31 47 35 50" stroke="#5a3d5c" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M37 50 Q41 47 45 50" stroke="#5a3d5c" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <ellipse cx="35" cy="55" rx="2" ry="1.5" fill="#DDA0DD" />
      {/* Blush */}
      <ellipse cx="25" cy="55" rx="3.5" ry="2" fill="#FFB6C1" opacity="0.4" />
      <ellipse cx="45" cy="55" rx="3.5" ry="2" fill="#FFB6C1" opacity="0.4" />
      {/* Tail curled around */}
      <path d="M95 68 Q105 55 100 42 Q96 35 90 40" stroke="#FFD1DC" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      {/* Zzz */}
      <text x="55" y="38" fill="#DDA0DD" fontSize="10" fontWeight="bold" opacity="0.6">z</text>
      <text x="62" y="30" fill="#DDA0DD" fontSize="13" fontWeight="bold" opacity="0.5">z</text>
      <text x="71" y="20" fill="#DDA0DD" fontSize="16" fontWeight="bold" opacity="0.4">z</text>
    </svg>
  );
}

export function PawPrint({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main pad */}
      <ellipse cx="20" cy="26" rx="8" ry="7" fill="currentColor" opacity="0.3" />
      {/* Toe beans */}
      <circle cx="12" cy="16" r="4" fill="currentColor" opacity="0.3" />
      <circle cx="20" cy="12" r="4" fill="currentColor" opacity="0.3" />
      <circle cx="28" cy="16" r="4" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

export function HeartIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20 35 C20 35 5 25 5 15 C5 9 9 5 15 5 C18 5 20 7 20 7 C20 7 22 5 25 5 C31 5 35 9 35 15 C35 25 20 35 20 35Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M15 2 L17 12 L27 15 L17 18 L15 28 L13 18 L3 15 L13 12Z"
        fill="currentColor"
        opacity="0.6"
      />
    </svg>
  );
}
