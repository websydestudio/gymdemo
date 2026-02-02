"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { CinematicLoader } from "@/components/layout/loader";
import { FooterSection } from "@/components/sections/footer-section";
import { HeroSection } from "@/components/sections/hero";
import { ProblemSection } from "@/components/sections/problem";
import { SystemSection } from "@/components/sections/system";
import { PeakSection } from "@/components/sections/peak";
import { BusinessSection } from "@/components/sections/business";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <CinematicLoader onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full bg-bg-primary min-h-screen text-text-primary"
        >
          <Navbar />
          <main className="flex flex-col">
            <HeroSection />
            <ProblemSection />
            <SystemSection />
            <PeakSection />
            <BusinessSection />
            <FooterSection />
          </main>

        </motion.div>
      )}
    </>
  );
}
