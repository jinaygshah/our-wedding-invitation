import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState("idle"); // idle, opening, revealing

  const handleTap = () => {
    if (phase !== "idle") return;
    setPhase("opening");
    setTimeout(() => setPhase("revealing"), 2200);
    setTimeout(() => onComplete(), 3400);
  };

  return (
    <AnimatePresence>
      {phase !== "revealing" ? null : (
        <motion.div
          className="fixed inset-0 z-50 bg-[#1a202e]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0, filter: "blur(20px)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      )}
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
        initial={{ opacity: 1 }}
        animate={phase === "revealing" ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 1.2 }}
        style={{
          pointerEvents: phase === "revealing" ? "none" : "auto",
          background: "radial-gradient(circle at 50% 40%, #232b3d 0%, #1a202e 60%, #0f141c 100%)",
        }}
      >
        {/* Ambient gold glow */}
        <div className="absolute w-[700px] h-[700px] rounded-full bg-[#c5a059]/8 blur-3xl animate-pulse" />
        {/* Ornamental corner flourishes */}
        <div className="absolute top-10 left-10 font-heading text-[#c5a059]/30 text-6xl select-none">❦</div>
        <div className="absolute top-10 right-10 font-heading text-[#c5a059]/30 text-6xl select-none rotate-90">❦</div>
        <div className="absolute bottom-10 left-10 font-heading text-[#c5a059]/30 text-6xl select-none -rotate-90">❦</div>
        <div className="absolute bottom-10 right-10 font-heading text-[#c5a059]/30 text-6xl select-none rotate-180">❦</div>

        <motion.p
          className="relative font-heading text-[#c5a059] text-sm tracking-[0.4em] uppercase mb-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          With Great Joy
        </motion.p>
        <motion.p
          className="relative font-heading italic text-[#f4e6d4]/70 text-lg tracking-[0.1em] mb-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          you are cordially invited
        </motion.p>

        {/* 3D Palace Envelope */}
        <motion.div
          className="relative cursor-pointer"
          onClick={handleTap}
          whileHover={phase === "idle" ? { scale: 1.02 } : {}}
          whileTap={phase === "idle" ? { scale: 0.98 } : {}}
          style={{ perspective: "1400px" }}
        >
          <div
            className="relative"
            style={{
              width: 340,
              height: 230,
              transformStyle: "preserve-3d",
              transform: "rotateX(8deg)",
              transition: "transform 0.6s ease",
            }}
          >
            {/* Envelope body - deep navy */}
            <div
              className="absolute inset-0 rounded-md"
              style={{
                background: "linear-gradient(135deg, #232b3d 0%, #1e2536 50%, #1a202e 100%)",
                border: "1px solid #c5a059",
                boxShadow: "0 12px 44px rgba(0,0,0,0.45), inset 0 0 24px rgba(197,160,89,0.1)",
                transform: "translateZ(-2px)",
              }}
            />

            {/* Ornate gold border frame */}
            <div
              className="absolute inset-2 rounded-sm pointer-events-none"
              style={{
                border: "1px solid #c5a059",
                boxShadow: "inset 0 0 0 3px rgba(26,32,46,0.7), inset 0 0 0 4px rgba(197,160,89,0.35)",
                transform: "translateZ(0px)",
              }}
            />

            {/* Corner ornaments on border */}
            {[
              { top: 4, left: 4 }, { top: 4, right: 4 },
              { bottom: 4, left: 4 }, { bottom: 4, right: 4 },
            ].map((pos, i) => (
              <div
                key={i}
                className="absolute font-heading text-[#c5a059] text-lg select-none"
                style={{ ...pos, transform: `translateZ(1px) rotate(${i * 90}deg)` }}
              >
                ❦
              </div>
            ))}

            {/* Bottom triangular folds */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 340 230"
              style={{ transform: "translateZ(1px)" }}
              preserveAspectRatio="none"
            >
              <polygon points="0,0 170,115 0,230" fill="#1e2536" stroke="#c5a059" strokeWidth="0.8" opacity="0.85" />
              <polygon points="340,0 170,115 340,230" fill="#1e2536" stroke="#c5a059" strokeWidth="0.8" opacity="0.85" />
              <polygon points="0,230 170,115 340,230" fill="#232b3d" stroke="#c5a059" strokeWidth="0.8" opacity="0.9" />
            </svg>

            {/* Invitation card that rises out */}
            <motion.div
              className="absolute left-1/2 flex flex-col items-center justify-center rounded-sm"
              style={{
                width: 250,
                height: 160,
                top: 35,
                marginLeft: -125,
                background: "linear-gradient(180deg, #232b3d 0%, #1a202e 100%)",
                border: "1px solid #c5a059",
                boxShadow: "0 6px 24px rgba(0,0,0,0.4)",
                transform: "translateZ(-1px)",
              }}
              animate={
                phase === "opening"
                  ? { y: -130, rotateZ: -1, opacity: 1 }
                  : { y: 0, rotateZ: 0, opacity: 0 }
              }
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            >
              <div className="absolute inset-2 rounded-sm border border-[#c5a059]/40" />
              <p className="font-heading text-[#f4e6d4] text-xl tracking-[0.25em] font-light">OUR WEDDING</p>
              <div className="flex items-center gap-2 my-3">
                <div className="h-px w-10 bg-[#c5a059]/60" />
                <span className="font-heading text-[#c5a059] text-sm">❦</span>
                <div className="h-px w-10 bg-[#c5a059]/60" />
              </div>
              <p className="font-body text-[#b8a88a] text-[10px] tracking-[0.2em]">23 · 24 · 25 FEB 2027</p>
            </motion.div>

            {/* Envelope flap (top) */}
            <motion.div
              className="absolute top-0 left-0 w-full"
              style={{
                height: 0,
                borderLeft: "170px solid transparent",
                borderRight: "170px solid transparent",
                borderTop: "115px solid #1e2536",
                transformOrigin: "top center",
                transformStyle: "preserve-3d",
                filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.3))",
              }}
              animate={phase === "opening" ? { rotateX: -180 } : { rotateX: 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            />

            {/* Gold wax seal */}
            {phase === "idle" && (
              <motion.div
                className="absolute flex items-center justify-center rounded-full"
                style={{
                  width: 56,
                  height: 56,
                  left: "calc(50% - 28px)",
                  top: 87,
                  zIndex: 20,
                  background: "radial-gradient(circle at 35% 30%, #e0bd72, #c5a059 55%, #9a7332)",
                  transform: "translateZ(60px)",
                  border: "2px solid rgba(244,230,212,0.4)",
                  boxShadow: "0 4px 14px rgba(154,115,50,0.5), inset 0 2px 4px rgba(255,255,255,0.3)",
                }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <span className="font-heading text-[#1a202e] text-xl" style={{ textShadow: "0 1px 1px rgba(255,255,255,0.2)" }}>
                  ❦
                </span>
              </motion.div>
            )}

            {/* Shimmer overlay on idle */}
            {phase === "idle" && (
              <div
                className="absolute inset-0 rounded-md pointer-events-none"
                style={{
                  transform: "translateZ(35px)",
                  background: "linear-gradient(105deg, transparent 40%, rgba(197,160,89,0.25) 50%, transparent 60%)",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 3.5s infinite",
                }}
              />
            )}
          </div>

          {/* Floating gold particles when opening */}
          {phase === "opening" && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    left: "50%",
                    top: "40%",
                    width: 3 + Math.random() * 3,
                    height: 3 + Math.random() * 3,
                    background: "#c5a059",
                  }}
                  animate={{
                    x: (i - 5) * 28,
                    y: -70 - Math.random() * 50,
                    opacity: [1, 0],
                    scale: [1, 0.3],
                  }}
                  transition={{ duration: 1.6, delay: 0.4 + i * 0.05 }}
                />
              ))}
            </div>
          )}
        </motion.div>

        {/* Tap instruction */}
        <motion.p
          className="relative mt-12 font-heading italic text-[#b8a88a] text-sm tracking-[0.15em]"
          animate={phase === "idle" ? { opacity: [0.4, 0.9, 0.4] } : { opacity: 0 }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          ~ Tap the seal to break it ~
        </motion.p>

        {/* Loading state after opening */}
        {phase === "opening" && (
          <motion.div
            className="relative mt-8 flex flex-col items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-[#c5a059]"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
            <p className="font-heading italic text-[#b8a88a] text-sm tracking-[0.1em]">
              Unveiling your invitation…
            </p>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}