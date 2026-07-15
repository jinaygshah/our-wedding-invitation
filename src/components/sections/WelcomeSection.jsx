import React from "react";
import { motion } from "framer-motion";

const HERO_IMG = "https://media.base44.com/images/public/6a551ec8de46ffb911e56eb3/09e3e5fff_generated_e4fb965e.png";

export default function WelcomeSection() {
  return (
    <section id="welcome" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Misty architectural courtyard with couple silhouette"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a202e]/40 via-[#1a202e]/20 to-[#1a202e]/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          className="font-body text-[#f4e6d4] text-xs md:text-sm tracking-[0.4em] uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Together with their families
        </motion.p>

        <motion.h1
          className="font-heading font-light text-[#f4e6d4] leading-none mb-4"
          style={{ fontSize: "clamp(3rem, 8vw, 10rem)" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Our Wedding
        </motion.h1>

        <motion.div
          className="flex items-center justify-center gap-4 mb-8"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-16 md:w-24 bg-[#c5a059]" />
          <span className="font-heading text-[#c5a059] text-2xl">♡</span>
          <div className="h-px w-16 md:w-24 bg-[#c5a059]" />
        </motion.div>

        <motion.p
          className="font-heading text-[#b8a88a] text-lg md:text-2xl tracking-[0.15em] font-light italic"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
        >
          February 23 – 25, 2027
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <p className="font-body text-[#b8a88a]/60 text-[10px] tracking-[0.3em] uppercase">Scroll</p>
          <div className="w-px h-8 bg-gradient-to-b from-[#c5a059] to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}