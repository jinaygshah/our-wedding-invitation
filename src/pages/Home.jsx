import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/SplashScreen";
import FloatingNav from "@/components/FloatingNav";
import WelcomeSection from "@/components/sections/WelcomeSection";
import StorySection from "@/components/sections/StorySection";
import EventsSection from "@/components/sections/EventsSection";
import VenueSection from "@/components/sections/VenueSection";
import CountdownSection from "@/components/sections/CountdownSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!showSplash && (
        <>
          <FloatingNav />
          <main>
            <WelcomeSection />
            <StorySection />
            <EventsSection />
            <VenueSection />
            <CountdownSection />
            <FooterSection />
          </main>
        </>
      )}
    </>
  );
}