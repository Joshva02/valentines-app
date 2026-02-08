"use client";

import React, { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeartIcon } from "./KittenSVGs";

/* ──────────────────────────────────────────────
   1. Triple-tap the duration badge
      "3 years, 1 month & 7 days together"
      → full-screen love letter overlay
   ────────────────────────────────────────────── */
export function useTripleTap(callback: () => void, threshold = 400) {
  const tapsRef = useRef<number[]>([]);

  const handleTap = useCallback(() => {
    const now = Date.now();
    tapsRef.current.push(now);
    // keep only taps within threshold window
    tapsRef.current = tapsRef.current.filter((t) => now - t < threshold);
    if (tapsRef.current.length >= 3) {
      tapsRef.current = [];
      callback();
    }
  }, [callback, threshold]);

  return handleTap;
}

export function LoveLetterOverlay({ show, onClose }: { show: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "radial-gradient(ellipse at center, rgba(255,182,193,0.97) 0%, rgba(221,160,221,0.97) 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            padding: "clamp(20px, 5vw, 40px)",
          }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 12 }}
            style={{
              background: "rgba(255,255,255,0.92)",
              borderRadius: "clamp(20px, 4vw, 32px)",
              padding: "clamp(28px, 6vw, 52px)",
              maxWidth: "min(90vw, 440px)",
              textAlign: "center",
              boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
            }}
          >
            <p style={{ fontSize: "clamp(2rem, 7vw, 3.5rem)", marginBottom: "16px" }}>💌</p>
            <h2
              className="font-pacifico"
              style={{
                fontSize: "clamp(1.4rem, 4.5vw, 2rem)",
                color: "#c9709e",
                marginBottom: "clamp(12px, 3vw, 20px)",
              }}
            >
              You found a secret!
            </h2>
            <p style={{ fontSize: "clamp(0.95rem, 2.8vw, 1.15rem)", color: "#8a6090", lineHeight: 1.7, fontWeight: 500 }}>
              Aeryn, every single day with you has been a gift.
              3 years, 1 month, and 7 days of falling deeper in love.
              Here&apos;s to forever more.
            </p>
            <p className="font-pacifico" style={{ fontSize: "clamp(1rem, 3vw, 1.3rem)", color: "#c9a0dc", marginTop: "clamp(12px, 3vw, 20px)" }}>
              — Josh
            </p>
            <p style={{ fontSize: "clamp(0.7rem, 1.8vw, 0.8rem)", color: "#d8bfd8", marginTop: "16px" }}>
              tap anywhere to close
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ──────────────────────────────────────────────
   2. Kitty click counter
      Tap the main kitty 7 times → secret msg
   ────────────────────────────────────────────── */
export function useKittyClicks() {
  const [clicks, setClicks] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  const handleClick = useCallback(() => {
    setClicks((prev) => {
      const next = prev + 1;
      if (next >= 7) {
        setShowSecret(true);
        setTimeout(() => setShowSecret(false), 4000);
        return 0;
      }
      return next;
    });
  }, []);

  return { clicks, showSecret, handleClick };
}

export function KittySecretMessage({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          style={{
            position: "fixed",
            top: "auto",
            bottom: "calc(50% + clamp(90px, 22vw, 150px))",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(255,255,255,0.95)",
            borderRadius: "20px",
            padding: "10px 20px",
            boxShadow: "0 4px 20px rgba(221,160,221,0.3)",
            zIndex: 100,
            border: "1px solid rgba(255,209,220,0.5)",
            textAlign: "center",
            width: "max-content",
            maxWidth: "85vw",
          }}
        >
          <p style={{ fontSize: "clamp(0.75rem, 2.2vw, 0.9rem)", color: "#c9709e", fontWeight: 600 }}>
            7 taps — like the 7 days that complete us!
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ──────────────────────────────────────────────
   3. Double-tap "For Aeryn" text
      → hearts explode upward with love messages
   ────────────────────────────────────────────── */
export function useDoubleTap(callback: () => void, threshold = 350) {
  const lastTap = useRef(0);

  const handleTap = useCallback(() => {
    const now = Date.now();
    if (now - lastTap.current < threshold) {
      lastTap.current = 0;
      callback();
    } else {
      lastTap.current = now;
    }
  }, [callback, threshold]);

  return handleTap;
}

export function HeartExplosion({ show }: { show: boolean }) {
  if (!show) return null;

  const messages = [
    "Josh + Aeryn",
    "3 years strong",
    "Forever & always",
    "My favourite person",
    "Best thing ever",
  ];

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999, overflow: "hidden" }}>
      {Array.from({ length: 25 }, (_, i) => {
        const left = 5 + Math.random() * 90;
        const delay = Math.random() * 1.5;
        const duration = 2 + Math.random() * 3;
        const size = 16 + Math.random() * 28;
        const colors = ["#FFB6C1", "#DDA0DD", "#FF91A4", "#FFC0CB", "#C9A0DC"];
        return (
          <motion.div
            key={i}
            initial={{ y: "100vh", x: `${left}vw`, opacity: 1, rotate: Math.random() * 360 }}
            animate={{ y: "-20vh", opacity: 0 }}
            transition={{ duration, delay, ease: "easeOut" }}
            style={{ position: "absolute", width: size, height: size, color: colors[i % 5] }}
          >
            <HeartIcon className="w-full h-full" />
          </motion.div>
        );
      })}
      {messages.map((msg, i) => (
        <motion.p
          key={msg}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.1, 1, 0.8] }}
          transition={{ duration: 3, delay: i * 0.4 }}
          className="font-pacifico"
          style={{
            position: "absolute",
            left: `${10 + (i * 18) % 70}%`,
            top: `${20 + (i * 15) % 50}%`,
            color: "#c9709e",
            fontSize: "clamp(0.9rem, 3vw, 1.2rem)",
            textShadow: "0 2px 10px rgba(255,255,255,0.8)",
            whiteSpace: "nowrap",
          }}
        >
          {msg}
        </motion.p>
      ))}
    </div>
  );
}

/* ──────────────────────────────────────────────
   4. Long-press / hold on the question card
      for 3 seconds → birthday surprise
   ────────────────────────────────────────────── */
export function useLongPress(callback: () => void, ms = 3000) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const start = useCallback(() => {
    timerRef.current = setTimeout(callback, ms);
  }, [callback, ms]);

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  return {
    onMouseDown: start,
    onMouseUp: stop,
    onMouseLeave: stop,
    onTouchStart: start,
    onTouchEnd: stop,
  };
}

export function BirthdaySurprise({ show, onClose }: { show: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99998,
            background: "radial-gradient(ellipse at center, rgba(243,238,255,0.97) 0%, rgba(255,240,243,0.97) 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            padding: "clamp(20px, 5vw, 40px)",
          }}
        >
          <motion.div
            initial={{ scale: 0, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: "spring", damping: 14 }}
            style={{
              background: "rgba(255,255,255,0.95)",
              borderRadius: "clamp(20px, 4vw, 32px)",
              padding: "clamp(28px, 6vw, 52px)",
              maxWidth: "min(90vw, 440px)",
              textAlign: "center",
              boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
            }}
          >
            <motion.p
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)", marginBottom: "12px" }}
            >
              🎂
            </motion.p>
            <h2
              className="font-pacifico"
              style={{
                fontSize: "clamp(1.3rem, 4.5vw, 2rem)",
                background: "linear-gradient(135deg, #c9709e, #9b6fb5)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                marginBottom: "clamp(12px, 3vw, 20px)",
              }}
            >
              Happy Birthday Eve, Aeryn!
            </h2>
            <p style={{ fontSize: "clamp(0.9rem, 2.8vw, 1.1rem)", color: "#8a6090", lineHeight: 1.7, fontWeight: 500 }}>
              Tomorrow is your special day, and I couldn&apos;t wait to start celebrating.
              You deserve the whole world and more.
            </p>
            <p className="font-pacifico" style={{ color: "#c9a0dc", marginTop: "16px", fontSize: "clamp(0.95rem, 2.5vw, 1.1rem)" }}>
              Your biggest fan, Josh
            </p>
            <p style={{ fontSize: "clamp(0.65rem, 1.5vw, 0.75rem)", color: "#d8bfd8", marginTop: "14px" }}>
              tap anywhere to close
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ──────────────────────────────────────────────
   5. Tiny hidden heart in bottom-left corner
      Tap it → live day/hour counter
   ────────────────────────────────────────────── */
export function HiddenHeartCounter() {
  const [show, setShow] = useState(false);

  // 3 years, 1 month, 7 days ago from Feb 8 2026 → ~Jan 1, 2023
  const startDate = new Date(2023, 0, 1);

  const now = new Date();
  const diffMs = now.getTime() - startDate.getTime();
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));

  return (
    <>
      {/* Tiny heart in bottom-left corner */}
      <motion.div
        onClick={() => setShow((p) => !p)}
        whileTap={{ scale: 1.5 }}
        style={{
          position: "fixed",
          bottom: "12px",
          left: "12px",
          width: "18px",
          height: "18px",
          color: "#E6E6FA",
          cursor: "pointer",
          zIndex: 50,
          opacity: 0.4,
        }}
      >
        <HeartIcon className="w-full h-full" />
      </motion.div>

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 10, x: -10 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 10 }}
            style={{
              position: "fixed",
              bottom: "38px",
              left: "12px",
              background: "rgba(255,255,255,0.95)",
              borderRadius: "16px",
              padding: "12px 18px",
              boxShadow: "0 4px 24px rgba(221,160,221,0.25)",
              zIndex: 50,
              border: "1px solid rgba(255,209,220,0.4)",
              maxWidth: "min(85vw, 280px)",
            }}
          >
            <p style={{ fontSize: "clamp(0.7rem, 2vw, 0.82rem)", color: "#8a6090", fontWeight: 600, lineHeight: 1.5 }}>
              Josh & Aeryn
            </p>
            <p style={{ fontSize: "clamp(0.65rem, 1.8vw, 0.78rem)", color: "#b07aac", lineHeight: 1.5 }}>
              {totalDays.toLocaleString()} days together
            </p>
            <p style={{ fontSize: "clamp(0.65rem, 1.8vw, 0.78rem)", color: "#b07aac", lineHeight: 1.5 }}>
              {totalHours.toLocaleString()} hours of love
            </p>
            <p style={{ fontSize: "clamp(0.6rem, 1.5vw, 0.7rem)", color: "#d8bfd8", marginTop: "4px" }}>
              ...and counting
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
