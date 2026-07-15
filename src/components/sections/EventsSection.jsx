import React from "react";
import { motion } from "framer-motion";
import { Music, Sun, MapPin, Gem, UtensilsCrossed, Heart, Clock } from "lucide-react";

const GARBA_IMG = "https://media.base44.com/images/public/6a551ec8de46ffb911e56eb3/274d722fb_generated_c097c7d1.png";
const DECOR_IMG = "https://media.base44.com/images/public/6a551ec8de46ffb911e56eb3/11c99af8c_generated_fde99131.png";
const RING_IMG = "https://media.base44.com/images/public/6a551ec8de46ffb911e56eb3/4db8e2484_generated_16e314e2.png";

const days = [
  {
    date: "February 23, 2027",
    dayLabel: "Day One",
    events: [
      {
        time: "Evening",
        title: "Garba Dance",
        description: "An enchanting evening of traditional dance and celebration, where colors whirl and joy fills the air under the starlit sky.",
        icon: Music,
        image: GARBA_IMG,
        venue: "We will announce soon",
        venueNote: "Stay tuned for the venue details",
      },
    ],
  },
  {
    date: "February 24, 2027",
    dayLabel: "Day Two",
    events: [
      {
        time: "6:00 AM",
        title: "Ganesh Puja",
        description: "The sacred morning ceremony invoking Lord Ganesh's blessings for an auspicious beginning to the wedding celebrations.",
        icon: Sun,
        image: DECOR_IMG,
      },
      {
        time: "11:00 AM",
        title: "Arrival at Venue",
        subtitle: "Ring Ceremony",
        description: "The ceremonial arrival followed by the exchange of rings — a symbol of the eternal bond and promise of togetherness.",
        icon: Gem,
        image: RING_IMG,
        venue: "La Pristina – Banquet Hall",
        venueNote: "Soham Pristine, Sindhu Bhavan Marg, Thaltej, Ahmedabad",
      },
      {
        time: "Afternoon",
        title: "Sangeet & Mameru",
        subtitle: "With Lunch",
        description: "An afternoon of music, dance performances, and the cherished Mameru tradition, complemented by a grand celebratory feast.",
        icon: UtensilsCrossed,
        venue: "La Pristina – Banquet Hall",
        venueNote: "Soham Pristine, Sindhu Bhavan Marg, Thaltej, Ahmedabad",
      },
    ],
  },
  {
    date: "February 25, 2027",
    dayLabel: "Day Three",
    events: [
      {
        time: "12:00 PM",
        title: "The Wedding",
        description: "The most awaited moment — where two souls unite in a timeless ceremony of love, surrounded by those who mean the most.",
        icon: Heart,
        isHighlight: true,
        venue: "2G52+364, Sarkhej – Gandhinagar Hwy, Makarba, Ahmedabad, Gujarat 380015",
      },
    ],
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="relative py-24 md:py-36 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a202e] via-[#c5a059]/5 to-[#1a202e]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="font-body text-[#b8a88a] text-xs tracking-[0.4em] uppercase mb-4">Three Days of Celebration</p>
          <h2 className="font-heading font-light text-[#f4e6d4]" style={{ fontSize: "clamp(2rem, 5vw, 5rem)" }}>
            The Events
          </h2>
          <div className="mt-4 mx-auto h-px w-16 bg-[#c5a059]" />
        </motion.div>

        {/* Day cards */}
        <div className="space-y-20">
          {days.map((day, di) => (
            <motion.div
              key={di}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              {/* Day header */}
              <div className="flex items-center gap-4 mb-10">
                <div className="frost-glass rounded-full px-5 py-2">
                  <p className="font-heading text-[#f4e6d4] text-lg md:text-xl tracking-wide">{day.dayLabel}</p>
                </div>
                <div className="h-px flex-1 bg-[#c5a059]/30" />
                <p className="font-body text-[#b8a88a] text-sm tracking-[0.1em]">{day.date}</p>
              </div>

              {/* Event cards */}
              <div className="space-y-6">
                {day.events.map((event, ei) => {
                  const Icon = event.icon;
                  return (
                    <motion.div
                      key={ei}
                      className={`frost-glass rounded-2xl overflow-hidden ${event.isHighlight ? "ring-1 ring-[#c5a059]/50" : ""}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: ei * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className={`flex flex-col ${event.image ? "md:flex-row" : ""}`}>
                        {/* Image */}
                        {event.image && (
                          <div className="md:w-2/5 shrink-0">
                            <img
                              src={event.image}
                              alt={event.title}
                              className="w-full h-48 md:h-full object-cover"
                            />
                          </div>
                        )}

                        {/* Content */}
                        <div className={`p-6 md:p-8 flex flex-col justify-center ${event.isHighlight ? "text-center items-center py-16 md:py-20 w-full" : ""}`}>
                          <div className={`flex items-center gap-3 mb-3 ${event.isHighlight ? "justify-center" : ""}`}>
                            <div className="w-9 h-9 rounded-full bg-[#c5a059]/15 flex items-center justify-center shrink-0">
                              <Icon size={16} className="text-[#b8a88a]" />
                            </div>
                            <span className="font-body text-[#c5a059] text-xs tracking-[0.2em] uppercase">{event.time}</span>
                          </div>

                          <h3 className={`font-heading text-[#f4e6d4] font-light tracking-wide mb-1 ${event.isHighlight ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl"}`}>
                            {event.title}
                          </h3>
                          {event.subtitle && (
                            <p className="font-heading text-[#c5a059] text-lg italic mb-3">{event.subtitle}</p>
                          )}
                          <p className={`font-body text-[#b8a88a] text-base leading-relaxed ${event.isHighlight ? "max-w-md" : ""}`}>
                            {event.description}
                          </p>

                          {/* Venue info */}
                          {event.venue && (
                            <div className={`mt-5 pt-5 border-t border-[#c5a059]/20 ${event.isHighlight ? "text-center" : ""}`}>
                              <div className={`flex items-start gap-2 ${event.isHighlight ? "justify-center" : ""}`}>
                                <MapPin size={14} className="text-[#c5a059] mt-1 shrink-0" />
                                <div>
                                  <p className="font-heading text-[#f4e6d4] text-sm md:text-base font-medium tracking-wide">
                                    {event.venue}
                                  </p>
                                  {event.venueNote && (
                                    <p className="font-body text-[#b8a88a] text-xs mt-1 leading-relaxed">
                                      {event.venueNote}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}