"use client"

import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProcessSection from '@/components/ProcessSection';
import WhatWeDoSection from '@/components/WhatWeDoSection';
import ContactHero from "@/components/ContactHero";
import ConnectCards from "@/components/ConnectCards";
import CTASection from '@/components/CTASection';
import FAQ from "@/components/FAQ"
import Footer from '@/components/Footer';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-\[999\] h-\[3px\] origin-left"
        style={{
          scaleX,
          background: '#39ff14',
          boxShadow: '0 0 12px rgba(57,255,20,0.7)',
        }}
      />

      <Navbar />

      <main>
        <HeroSection />
        {/* <StatsBar /> */}
        <ProcessSection />
        <WhatWeDoSection />
        <ContactHero/>
        <ConnectCards/>
        <FAQ/>
        {/* <ProblemArchive /> */}
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
