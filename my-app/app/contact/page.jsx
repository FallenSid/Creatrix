"use client"

import Navbar      from "@/components/Navbar";
import ContactHero from "@/components/ContactHero";
import ConnectCards from "@/components/ConnectCards";
import CTASection   from "@/components/CTASection";
import Footer      from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <main>
        {/* Hero + Contact Form */}
        <ContactHero />

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-linear-to-r from-transparent via-[#222] to-transparent" />
        </div>

        {/* Other ways to connect */}
        <ConnectCards />

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-linear-to-r from-transparent via-[#222] to-transparent" />
        </div>


        {/* CTA Banner */}
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
