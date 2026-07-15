import React from "react";
import { motion } from "framer-motion";

const STORY_IMG = "https://media.base44.com/images/public/6a551ec8de46ffb911e56eb3/c51e98898_generated_7e0b6575.png";

const milestones = [
  { year: "The Beginning", description: "Two souls crossed paths, and the universe held its breath. What began as a chance encounter bloomed into something neither could have imagined." },
  { year: "The Journey", description: "Through laughter shared over countless evenings and dreams whispered under starlit skies, a beautiful bond was forged — one that grew stronger with every passing day." },
  { year: "The Promise", description: "A moment of certainty, a question asked, and a joyful yes that echoed through eternity. Two hearts chose each other, forever." },
  { year: "The Celebration", description: "Now, surrounded by loved ones, we celebrate this union — a love story written in the stars, sealed with vows, and cherished for a lifetime." },
];

export default function StorySection() {
  return (
    <section id="story" className="relative py-24 md:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="font-body text-[#b8a88a] text-xs tracking-[0.4em] uppercase mb-4">A Love Written in the Stars</p>
          <h2 className="font-heading font-light text-[#f4e6d4]" style={{ fontSize: "clamp(2rem, 5vw, 5rem)" }}>
            Our Story
          </h2>
          <div className="mt-4 mx-auto h-px w-16 bg-[#c5a059]" />
        </motion.div>

        {/* Image + timeline layout */}
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start">
          {/* Image */}
          <motion.div
            className="md:col-span-5 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="frost-glass rounded-2xl p-3">
              <img
                src={STORY_IMG}
                alt="Delicate white silk fabric with silver embroidery"
                className="w-full rounded-xl object-cover aspect-[4/5]"
              />
            </div>
          </motion.div>

          {/* Timeline */}
          <div className="md:col-span-7 relative">
            <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#c5a059]/40 to-transparent" />
            
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                className="relative pl-12 md:pl-16 pb-14 last:pb-0"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
              >
                {/* Dot */}
                <div className="absolute left-2.5 md:left-4.5 top-1.5 w-3 h-3 rounded-full bg-[#c5a059] border-2 border-[#1a202e]" />
                
                <h3 className="font-heading text-[#f4e6d4] text-2xl md:text-3xl font-light mb-3 tracking-wide">
                  {m.year}
                </h3>
                <p className="font-body text-[#b8a88a] text-base leading-relaxed">
                  {m.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}