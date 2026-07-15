import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const navItems = [
  { label: "Welcome", href: "#welcome" },
  { label: "Our Story", href: "#story" },
  { label: "Events", href: "#events" },
  { label: "Venue", href: "#venue" },
  { label: "Countdown", href: "#countdown" },
];

export default function FooterSection() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0f141c]" />
      {/* Subtle gold top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c5a059]/40 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="font-heading text-[#c5a059]/50 text-lg">❦</span>
            <h3 className="font-heading font-light text-[#f4e6d4] text-3xl md:text-5xl tracking-wide">
              Our Wedding
            </h3>
            <span className="font-heading text-[#c5a059]/50 text-lg">❦</span>
          </div>
          <p className="font-heading text-[#c5a059] text-lg italic mb-10">
            February 23 – 25, 2027
          </p>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className="font-body text-[#b8a88a]/60 hover:text-[#c5a059] text-sm tracking-[0.1em] transition-all duration-300 min-h-[48px] flex items-center"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="h-px w-32 bg-[#c5a059]/20 mx-auto mb-8" />

          <div className="flex items-center justify-center gap-2 text-[#b8a88a]/50">
            <p className="font-body text-xs tracking-[0.15em]">Made with</p>
            <Heart size={12} className="text-[#c5a059]/70" fill="currentColor" />
            <p className="font-body text-xs tracking-[0.15em]">for our special day</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}