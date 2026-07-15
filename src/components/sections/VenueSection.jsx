import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Navigation, ExternalLink } from "lucide-react";

const VENUE_IMG = "https://media.base44.com/images/public/6a551ec8de46ffb911e56eb3/424cf6f60_image.png";

const FULL_ADDRESS = "Soham Pristine, 202/203/204, Sindhu Bhavan Marg, nr. Shaligram-2, nr. Shajanand Bungalow, PRL Colony, Thaltej, Ahmedabad, Gujarat 380059";

const MAPS_EMBED_SRC = "https://www.google.com/maps?q=" + encodeURIComponent(FULL_ADDRESS) + "&output=embed";
const MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(FULL_ADDRESS);

export default function VenueSection() {
  return (
    <section id="venue" className="relative py-24 md:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="font-body text-[#c5a059] text-xs tracking-[0.4em] uppercase mb-4">Where We Celebrate</p>
          <h2 className="font-heading font-light text-[#f4e6d4]" style={{ fontSize: "clamp(2rem, 5vw, 5rem)" }}>
            The Venue
          </h2>
          <div className="mt-4 mx-auto h-px w-16 bg-[#c5a059]" />
        </motion.div>

        {/* Venue image */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src={VENUE_IMG}
            alt="Grand wedding venue with marble floors and glass windows"
            className="w-full h-[50vh] md:h-[60vh] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f141c]/85 via-transparent to-transparent" />

          {/* Overlay content */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <h3 className="font-heading text-[#f4e6d4] text-3xl md:text-5xl font-light tracking-wide mb-2">
              La Pristina – Banquet Hall
            </h3>
            <p className="font-body text-[#f4e6d4]/70 text-base md:text-lg">
              An architectural masterpiece where elegance meets tradition
            </p>
          </div>
        </motion.div>

        {/* Google Map embed */}
        <motion.div
          className="frost-glass rounded-3xl p-3 md:p-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <iframe
            title="Venue Location on Google Maps"
            src={MAPS_EMBED_SRC}
            className="w-full h-[320px] md:h-[450px] rounded-2xl border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

        {/* Info cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: MapPin,
              label: "Address",
              value: "Soham Pristine",
              detail: FULL_ADDRESS,
            },
            {
              icon: Clock,
              label: "Dates",
              value: "Feb 23 – 25, 2027",
              detail: "Three days of love and celebration",
            },
            {
              icon: Navigation,
              label: "Getting There",
              value: "Open in Maps",
              detail: "Tap below for turn-by-turn directions",
              link: MAPS_LINK,
            },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                className="frost-glass rounded-2xl p-6 md:p-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 rounded-full bg-[#c5a059]/15 flex items-center justify-center mx-auto mb-4">
                  <Icon size={20} className="text-[#c5a059]" />
                </div>
                <p className="font-body text-[#c5a059] text-xs tracking-[0.2em] uppercase mb-2">{card.label}</p>
                <h4 className="font-heading text-[#f4e6d4] text-xl md:text-2xl font-light mb-2">{card.value}</h4>
                <p className="font-body text-[#b8a88a] text-sm leading-relaxed">{card.detail}</p>
                {card.link && (
                  <a
                    href={card.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 font-body text-[#b8a88a] text-xs tracking-[0.15em] uppercase hover:text-[#c5a059] transition-colors min-h-[48px]"
                  >
                    Get Directions
                    <ExternalLink size={12} />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}