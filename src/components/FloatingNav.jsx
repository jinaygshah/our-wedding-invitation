import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Welcome", href: "#welcome" },
  { label: "Our Story", href: "#story" },
  { label: "Events", href: "#events" },
  { label: "Venue", href: "#venue" },
  { label: "Countdown", href: "#countdown" },
];

export default function FloatingNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop nav */}
      <motion.nav
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 hidden md:flex frost-glass rounded-full px-2 py-2 gap-1 shadow-lg shadow-black/5"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
      >
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => scrollTo(item.href)}
            className="px-5 py-2.5 rounded-full text-sm font-body tracking-[0.08em] text-[#b8a88a] hover:text-[#f4e6d4] hover:bg-[#c5a059]/15 transition-all duration-300 min-h-[44px]"
          >
            {item.label}
          </button>
        ))}
      </motion.nav>

      {/* Mobile nav button */}
      <motion.button
        className="fixed bottom-6 right-6 z-40 md:hidden frost-glass rounded-full w-14 h-14 flex items-center justify-center shadow-lg shadow-black/5"
        onClick={() => setMobileOpen(!mobileOpen)}
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        {mobileOpen ? <X size={20} className="text-[#f4e6d4]" /> : <Menu size={20} className="text-[#f4e6d4]" />}
      </motion.button>

      {/* Mobile nav menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-40 md:hidden frost-glass rounded-2xl py-3 px-2 shadow-lg shadow-black/5 flex flex-col gap-1"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.25 }}
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className="px-5 py-3 rounded-xl text-sm font-body tracking-[0.08em] text-[#b8a88a] hover:text-[#f4e6d4] hover:bg-[#c5a059]/15 transition-all duration-300 text-left min-h-[48px]"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}