"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingDecorations from "./FloatingDecorations";
import FallingHearts from "./FallingHearts";
import { SanrioKittyWithHeart, PlayfulKitten, SittingKitten, HeartIcon } from "./KittenSVGs";
import {
  useTripleTap,
  LoveLetterOverlay,
  useKittyClicks,
  KittySecretMessage,
  useDoubleTap,
  HeartExplosion,
  useLongPress,
  BirthdaySurprise,
  HiddenHeartCounter,
} from "./EasterEggs";

const noMessages = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Pretty please?",
  "Josh will cry...",
  "The kittens are sad!",
  "But... 3 years!",
  "Don't break Josh's heart!",
  "I'll make you cake!",
  "Birthday wish denied 🥺",
  "Pleeeease Aeryn?",
  "I'll be sooo sad...",
  "🥺🥺🥺",
];

export default function ValentinePage() {
  const [entered, setEntered] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [yesScale, setYesScale] = useState(1);
  const [mounted, setMounted] = useState(false);
  const [showBirthday, setShowBirthday] = useState(false);
  const [showLoveLetter, setShowLoveLetter] = useState(false);
  const [showHeartExplosion, setShowHeartExplosion] = useState(false);

  // Easter egg hooks
  const { showSecret, handleClick: handleKittyClick } = useKittyClicks();
  const longPressHandlers = useLongPress(() => setShowBirthday(true), 3000);
  const handleTripleTap = useTripleTap(() => setShowLoveLetter(true));
  const handleDoubleTap = useDoubleTap(() => {
    setShowHeartExplosion(true);
    setTimeout(() => setShowHeartExplosion(false), 4500);
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const moveNoButton = useCallback(() => {
    if (!containerRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const buttonWidth = 160;
    const buttonHeight = 56;
    const padding = 16;

    const maxX = container.width - buttonWidth - padding;
    const maxY = container.height - buttonHeight - padding;

    const newX = padding + Math.random() * Math.max(0, maxX - padding);
    const newY = padding + Math.random() * Math.max(0, maxY - padding);

    setNoPosition({ x: newX, y: newY });
    setNoCount((prev) => prev + 1);
    setYesScale((prev) => Math.min(prev + 0.1, 2));
  }, []);

  const handleNoHover = useCallback(() => {
    moveNoButton();
  }, [moveNoButton]);

  const handleNoTouch = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      moveNoButton();
    },
    [moveNoButton]
  );

  const handleYes = () => {
    setAccepted(true);
  };

  if (!mounted) {
    return (
      <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center" }} />
    );
  }

  /* ════════════ SPLASH / ENTRY SCREEN ════════════ */
  if (!entered) {
    return (
      <div
        style={{
          minHeight: "100dvh",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "clamp(20px, 5vh, 36px)",
          padding: "clamp(20px, 5vw, 40px)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="noise-overlay" />
        <FloatingDecorations />

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "clamp(100px, 25vw, 150px)",
            height: "clamp(100px, 25vw, 150px)",
            filter: "drop-shadow(0 4px 20px rgba(221,160,221,0.3))",
          }}
        >
          <SittingKitten className="w-full h-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{ textAlign: "center" }}
        >
          <p
            className="font-pacifico"
            style={{
              fontSize: "clamp(1.3rem, 4.5vw, 2rem)",
              background: "linear-gradient(135deg, #c9709e, #9b6fb5)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: "clamp(6px, 1.5vw, 10px)",
            }}
          >
            Hey Aeryn...
          </p>
          <p
            style={{
              fontSize: "clamp(0.8rem, 2.2vw, 0.95rem)",
              color: "#b07aac",
              fontWeight: 500,
            }}
          >
            I made something for you
          </p>
        </motion.div>

        <motion.button
          onClick={() => setEntered(true)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: "clamp(14px, 3vw, 18px) clamp(36px, 8vw, 56px)",
            fontSize: "clamp(1rem, 3vw, 1.15rem)",
            fontWeight: 700,
            fontFamily: "'Quicksand', sans-serif",
            background: "linear-gradient(135deg, #FFB6C1, #DDA0DD)",
            color: "white",
            border: "none",
            borderRadius: "100px",
            cursor: "pointer",
            animation: "pulse-glow 2.5s ease-in-out infinite",
            boxShadow: "0 4px 24px rgba(255,182,193,0.4), 0 2px 8px rgba(221,160,221,0.3)",
            textShadow: "0 1px 2px rgba(0,0,0,0.1)",
            letterSpacing: "0.02em",
          }}
        >
          Open
        </motion.button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        minHeight: "100dvh",
        width: "100%",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Noise texture */}
      <div className="noise-overlay" />

      {/* Floating decorations */}
      <FloatingDecorations />

      {/* Easter eggs */}
      <LoveLetterOverlay show={showLoveLetter} onClose={() => setShowLoveLetter(false)} />
      <HeartExplosion show={showHeartExplosion} />
      <HiddenHeartCounter />
      <BirthdaySurprise show={showBirthday} onClose={() => setShowBirthday(false)} />

      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              position: "relative",
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "clamp(14px, 3.5vh, 28px)",
              padding: "clamp(16px, 4vw, 40px)",
              width: "100%",
              maxWidth: "min(92vw, 520px)",
            }}
          >
            {/* Main kitty — tap 7 times for easter egg */}
            <motion.div
              onClick={handleKittyClick}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{
                width: "clamp(90px, 22vw, 150px)",
                height: "clamp(90px, 22vw, 150px)",
                filter: "drop-shadow(0 4px 20px rgba(221, 160, 221, 0.3))",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <SanrioKittyWithHeart className="w-full h-full" />
              <KittySecretMessage show={showSecret} />
            </motion.div>

            {/* Question card — long press for birthday surprise */}
            <motion.div
              {...longPressHandlers}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
              style={{
                background:
                  "linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(255, 240, 243, 0.82), rgba(243, 238, 255, 0.88))",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                borderRadius: "clamp(20px, 4vw, 32px)",
                padding: "clamp(24px, 5vw, 44px) clamp(20px, 5vw, 40px)",
                boxShadow:
                  "0 8px 32px rgba(221, 160, 221, 0.15), 0 2px 8px rgba(255, 182, 193, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.6)",
                border: "1px solid rgba(255, 209, 220, 0.4)",
                textAlign: "center",
                width: "100%",
                userSelect: "none",
              }}
            >
              {/* "For Aeryn" header — double-tap for heart explosion */}
              <motion.p
                onClick={handleDoubleTap}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 0.7, y: 0 }}
                transition={{ delay: 0.5 }}
                style={{
                  fontSize: "clamp(0.8rem, 2.2vw, 0.95rem)",
                  color: "#c9a0dc",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "clamp(6px, 1.5vw, 12px)",
                  cursor: "default",
                }}
              >
                For Aeryn
              </motion.p>

              <h1
                className="font-pacifico"
                style={{
                  fontSize: "clamp(1.5rem, 5.5vw, 2.6rem)",
                  lineHeight: 1.3,
                  background: "linear-gradient(135deg, #c9709e, #9b6fb5, #c9709e)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "shimmer 4s linear infinite",
                  marginBottom: "clamp(6px, 1.5vw, 12px)",
                }}
              >
                Will you be my Valentine?
              </h1>

              {/* Duration badge — triple-tap for love letter */}
              <motion.div
                onClick={handleTripleTap}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                style={{
                  display: "inline-block",
                  background: "linear-gradient(135deg, rgba(255,182,193,0.2), rgba(221,160,221,0.2))",
                  borderRadius: "100px",
                  padding: "6px 16px",
                  marginBottom: "clamp(4px, 1vw, 8px)",
                  cursor: "default",
                }}
              >
                <p style={{ fontSize: "clamp(0.72rem, 2vw, 0.88rem)", color: "#b07aac", fontWeight: 600 }}>
                  3 years, 1 month & 7 days together
                </p>
              </motion.div>

              {/* Dynamic message based on No attempts */}
              {noCount > 0 && (
                <motion.p
                  key={noCount}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    fontSize: "clamp(0.82rem, 2.5vw, 1rem)",
                    color: "#b07aac",
                    fontWeight: 500,
                    marginTop: "8px",
                  }}
                >
                  {noCount >= 5
                    ? "Come on Aeryn, you know the answer..."
                    : noCount >= 3
                    ? "The kittens really want you to say yes!"
                    : "You can't run from love!"}
                </motion.p>
              )}
            </motion.div>

            {/* Buttons */}
            <div
              style={{
                display: "flex",
                gap: "clamp(12px, 3vw, 20px)",
                justifyContent: "center",
                flexWrap: "wrap",
                width: "100%",
                position: "relative",
                minHeight: "60px",
              }}
            >
              {/* Yes Button — grows each time No is pressed */}
              <motion.button
                onClick={handleYes}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                animate={{ scale: yesScale }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{
                  padding: "clamp(12px, 2.5vw, 16px) clamp(28px, 6vw, 48px)",
                  fontSize: "clamp(1rem, 3vw, 1.2rem)",
                  fontWeight: 700,
                  fontFamily: "'Quicksand', sans-serif",
                  background: "linear-gradient(135deg, #FFB6C1, #DDA0DD)",
                  color: "white",
                  border: "none",
                  borderRadius: "100px",
                  cursor: "pointer",
                  animation: "pulse-glow 2s ease-in-out infinite",
                  boxShadow:
                    "0 4px 20px rgba(255, 182, 193, 0.4), 0 2px 8px rgba(221, 160, 221, 0.3)",
                  letterSpacing: "0.02em",
                  position: "relative",
                  zIndex: 12,
                  textShadow: "0 1px 2px rgba(0,0,0,0.1)",
                }}
              >
                Yes! 💕
              </motion.button>

              {/* No Button — runs away */}
              <motion.button
                onMouseEnter={handleNoHover}
                onTouchStart={handleNoTouch}
                animate={
                  noPosition
                    ? {
                        position: "fixed" as const,
                        left: noPosition.x,
                        top: noPosition.y,
                        scale: Math.max(0.55, 1 - noCount * 0.06),
                      }
                    : {}
                }
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                  mass: 0.8,
                }}
                style={{
                  padding: "clamp(12px, 2.5vw, 16px) clamp(28px, 6vw, 48px)",
                  fontSize: "clamp(0.9rem, 2.5vw, 1.1rem)",
                  fontWeight: 600,
                  fontFamily: "'Quicksand', sans-serif",
                  background: "rgba(255, 255, 255, 0.6)",
                  color: "#b07aac",
                  border: "2px solid rgba(216, 191, 216, 0.5)",
                  borderRadius: "100px",
                  cursor: "pointer",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  boxShadow: "0 2px 12px rgba(221, 160, 221, 0.15)",
                  letterSpacing: "0.02em",
                  zIndex: noPosition ? 9999 : 12,
                  whiteSpace: "nowrap",
                }}
              >
                {noMessages[Math.min(noCount, noMessages.length - 1)]}
              </motion.button>
            </div>

            {/* Sub-text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 1.2 }}
              style={{
                fontSize: "clamp(0.7rem, 1.8vw, 0.82rem)",
                color: "#c9a0dc",
                fontWeight: 500,
                textAlign: "center",
              }}
            >
              psst... the kittens are rooting for you to say yes
            </motion.p>
          </motion.div>
        ) : (
          /* ════════════ CELEBRATION SCREEN ════════════ */
          <motion.div
            key="celebration"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", damping: 15 }}
            style={{
              position: "relative",
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "clamp(14px, 3.5vh, 24px)",
              padding: "clamp(20px, 5vw, 44px)",
              width: "100%",
              maxWidth: "min(92vw, 520px)",
              textAlign: "center",
            }}
          >
            {/* Falling hearts */}
            <FallingHearts />

            {/* Happy kitty */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, -5, 5, 0],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={{
                width: "clamp(110px, 28vw, 170px)",
                height: "clamp(110px, 28vw, 170px)",
                filter: "drop-shadow(0 6px 24px rgba(221, 160, 221, 0.4))",
              }}
            >
              <PlayfulKitten className="w-full h-full" />
            </motion.div>

            {/* Success card */}
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.92), rgba(255,240,243,0.88), rgba(243,238,255,0.92))",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                borderRadius: "clamp(20px, 4vw, 32px)",
                padding: "clamp(24px, 5vw, 44px) clamp(20px, 5vw, 40px)",
                boxShadow:
                  "0 12px 40px rgba(221,160,221,0.2), 0 4px 12px rgba(255,182,193,0.15), inset 0 1px 0 rgba(255,255,255,0.7)",
                border: "1px solid rgba(255,209,220,0.5)",
                width: "100%",
              }}
            >
              <motion.h1
                className="font-pacifico"
                style={{
                  fontSize: "clamp(1.8rem, 6vw, 3rem)",
                  lineHeight: 1.2,
                  background: "linear-gradient(135deg, #e06b8f, #b06ab3, #e06b8f)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "shimmer 3s linear infinite",
                  marginBottom: "clamp(8px, 2vw, 16px)",
                }}
              >
                Yay!!!
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{
                  fontSize: "clamp(1rem, 3vw, 1.25rem)",
                  color: "#8a6090",
                  fontWeight: 600,
                  lineHeight: 1.6,
                  marginBottom: "clamp(8px, 2vw, 14px)",
                }}
              >
                I knew you&apos;d say yes, Aeryn!
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                style={{
                  fontSize: "clamp(0.88rem, 2.5vw, 1.08rem)",
                  color: "#b07aac",
                  fontWeight: 500,
                  lineHeight: 1.6,
                }}
              >
                3 years, 1 month, 7 days... and I&apos;d choose you every single time.
                You&apos;re my favourite person in the whole world.
              </motion.p>

              {/* Birthday teaser */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                style={{
                  marginTop: "clamp(12px, 3vw, 20px)",
                  padding: "10px 16px",
                  background: "linear-gradient(135deg, rgba(255,182,193,0.15), rgba(221,160,221,0.15))",
                  borderRadius: "16px",
                  border: "1px solid rgba(255,209,220,0.3)",
                }}
              >
                <p style={{ fontSize: "clamp(0.8rem, 2.2vw, 0.95rem)", color: "#c9709e", fontWeight: 600 }}>
                  P.S. Happy Birthday Eve 🎂
                </p>
                <p style={{ fontSize: "clamp(0.72rem, 1.8vw, 0.85rem)", color: "#b07aac", fontWeight: 500, marginTop: "4px" }}>
                  Tomorrow is all about you
                </p>
              </motion.div>

              {/* Hearts row */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "clamp(8px, 2vw, 14px)",
                  marginTop: "clamp(14px, 3vw, 24px)",
                }}
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.3, 1], y: [0, -5, 0] }}
                    transition={{ duration: 1.2, delay: i * 0.15, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      width: "clamp(18px, 4.5vw, 30px)",
                      height: "clamp(18px, 4.5vw, 30px)",
                      color: ["#FFB6C1", "#DDA0DD", "#FF91A4", "#D8BFD8", "#FFC0CB"][i],
                    }}
                  >
                    <HeartIcon className="w-full h-full" />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              style={{ textAlign: "center" }}
            >
              <p
                className="font-pacifico"
                style={{
                  fontSize: "clamp(1rem, 3vw, 1.3rem)",
                  color: "#c9709e",
                }}
              >
                All my love, Josh
              </p>
              <p
                style={{
                  fontSize: "clamp(0.7rem, 1.8vw, 0.82rem)",
                  color: "#d8bfd8",
                  marginTop: "6px",
                }}
              >
                Happy Valentine&apos;s Day 2026
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spotify player — fixed bottom-right, tappable size */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        style={{
          position: "fixed",
          bottom: 8,
          right: 8,
          zIndex: 40,
          pointerEvents: "auto",
          width: "clamp(280px, 60vw, 352px)",
        }}
      >
        <iframe
          style={{ borderRadius: "12px", border: "none" }}
          src="https://open.spotify.com/embed/track/1aFi6Qx3dlyc7bCf9Cd7H7?utm_source=generator&theme=0&autoplay=1"
          width="100%"
          height="80"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </motion.div>
    </div>
  );
}
