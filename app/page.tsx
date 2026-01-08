"use client";

import { useEffect, useState } from "react";
import Preloader from "@/components/Preloader";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { SocialLinks } from "@/components/ui/social-links";
import { motion } from "framer-motion";
import { AuthModal } from "@/components/ui/auth-modal";
import { LocationTag } from "@/components/ui/location-tag";
import { Button } from "@/components/ui/button";
import { ServicesSection } from "@/components/ui/services-section";
import { GlassNavbar } from "@/components/ui/glass-navbar";
import { LeadPopup } from "@/components/ui/lead-popup";

import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Testimonials } from "@/components/ui/testimonials";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [showLeadPopup, setShowLeadPopup] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  useEffect(() => {
    // Show preloader for exactly 2.5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Show lead popup 3.5s after preloader finishes
      setTimeout(() => setShowLeadPopup(true), 3500);
      // Show WhatsApp button 4s after preloader finishes (so 0.5s after popup)
      setTimeout(() => setShowWhatsApp(true), 4000);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[#030303] text-white">
      {isLoading && <Preloader />}

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Section 0: Navbar */}
          <GlassNavbar />

          <LeadPopup isOpen={showLeadPopup} onClose={() => setShowLeadPopup(false)} />
          <WhatsAppButton show={showWhatsApp} />

          {/* Section 1: Hero */}
          <HeroGeometric
            badge="India's Leading Agency"
            title1="Calistic"
            title2="Media"
          />

          {/* Section 2: Services */}
          <ServicesSection />

          {/* Section 3: Testimonials */}
          <Testimonials />

          {/* Section 4: Contact & Location */}
          <section className="container mx-auto px-4 md:px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Column 1: Empty Spacer (or removed content) */}
              <div className="hidden lg:block lg:flex-1" />

              {/* Column 2: Location Tag */}
              <div className="flex flex-col items-center lg:items-end gap-8">
                <LocationTag
                  city="Kolkata"
                  country="India"
                  timezone="IST"
                />

                <div className="space-y-4 text-white/60 font-light text-center lg:text-right">
                  <p className="text-lg leading-relaxed max-w-md">
                    117 B, Jodhpur Park, Kol 68. Near Dhakuria Bus Stand, Opp Jodhpur Park Girls School, Beside Indian Bank, Gita Bhaban.
                  </p>
                  <div className="flex flex-col gap-2 text-white/80 font-normal">
                    <p>8240721057</p>
                    <p>calisticproduction@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Footer */}
          <footer className="border-t border-white/5 py-12 bg-black/20">
            <div className="container mx-auto px-4">
              <SocialLinks />
              <p className="text-center text-white/20 text-sm mt-8">
                © {new Date().getFullYear()} Calistic Media. All rights reserved.
              </p>
            </div>
          </footer>

          <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
        </motion.div>
      )}
    </main>
  );
}
