import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const WEDDING_DATE = new Date("2027-02-25T12:00:00");

function getTimeLeft() {
  const now = new Date();
  const diff = WEDDING_DATE - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSection() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section id="countdown" className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a202e] via-[#232b3d] to-[#1a202e]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="font-body text-[#b8a88a] text-xs tracking-[0.4em] uppercase mb-4">Counting Every Moment</p>
          <h2 className="font-heading font-light text-[#f4e6d4] mb-4" style={{ fontSize: "clamp(2rem, 5vw, 5rem)" }}>
            Until We Say I Do
          </h2>
          <div className="mx-auto h-px w-16 bg-[#c5a059] mb-16" />
        </motion.div>

        {/* Countdown blocks */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {units.map((unit, i) => (
            <motion.div
              key={unit.label}
              className="frost-glass rounded-2xl py-8 md:py-12 px-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="font-heading font-light text-[#f4e6d4] leading-none mb-2" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
                {String(unit.value).padStart(2, "0")}
              </p>
              <p className="font-body text-[#b8a88a] text-xs tracking-[0.3em] uppercase">{unit.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Wedding date callout */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="font-heading text-[#c5a059] text-lg md:text-xl tracking-[0.1em] italic">
            February 25, 2027 · 12:00 PM
          </p>
        </motion.div>
      </div>
    </section>
  );
}