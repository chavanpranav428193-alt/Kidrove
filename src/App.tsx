/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Sparkles, Phone, ShieldCheck, ArrowUp, Send } from "lucide-react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import DetailsSection from "./components/DetailsSection";
import OutcomesSection from "./components/OutcomesSection";
import SandboxPlayground from "./components/SandboxPlayground";
import WhySection from "./components/WhySection";
import FAQSection from "./components/FAQSection";
import RegistrationForm from "./components/RegistrationForm";

export default function App() {
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating CTA once user scrolls past the hero section
      if (window.scrollY > 500) {
        setShowFloatingCta(true);
      } else {
        setShowFloatingCta(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FCFBF7] selection:bg-brand-cyan/20 selection:text-stone-900 text-[#2D2A26]">
      {/* Navbar Container */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection onEnrollClick={() => scrollToSection("register")} />

      {/* Workshop Specs / Details cards */}
      <DetailsSection />

      {/* Curriculum / Learning Outcomes checklist */}
      <OutcomesSection />

      {/* Interactive live preview sandbox of curriculum */}
      <SandboxPlayground />

      {/* Why kids love this workshop section */}
      <WhySection />

      {/* Frequently Asked Questions accordion */}
      <FAQSection />

      {/* Lead Registration submission form with backend integration */}
      <RegistrationForm />

      {/* Highly Crafted Trust-Building Footer */}
      <footer className="bg-[#F4F2EB] border-t border-brand-purple/20 py-16 text-xs text-[#5C564F] font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            
            {/* Logo and brief summary */}
            <div className="md:col-span-2">
              <span className="font-display font-bold text-[#2D2A26] text-lg tracking-tight flex items-center gap-1.5 leading-none">
                Kidrove
              </span>
              <p className="text-[#6B655B] mt-3 text-xs leading-relaxed max-w-sm font-sans">
                Kidrove is India's leading online sandbox workspace designed to cultivate micro-science, advanced computing, computational learning, and robotics logic.
              </p>
              <div className="mt-4 flex items-center gap-2 text-emerald-800 font-bold text-[11px] leading-none">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>COPPA & ISO 27001 Data Privacy Certified</span>
              </div>
            </div>

            {/* Links Block */}
            <div className="flex flex-col gap-2.5">
              <h4 className="text-[#2D2A26] font-extrabold tracking-wider uppercase text-[10px] mb-1">NAVIGATION</h4>
              <button onClick={() => scrollToSection("details")} className="text-left text-[#5C564F] hover:text-brand-purple transition-colors cursor-pointer">
                - Specs &amp; Details
              </button>
              <button onClick={() => scrollToSection("outcomes")} className="text-left text-[#5C564F] hover:text-brand-purple transition-colors cursor-pointer">
                - Learning Outcomes
              </button>
              <button onClick={() => scrollToSection("why")} className="text-left text-[#5C564F] hover:text-brand-purple transition-colors cursor-pointer">
                - Why Choose Us
              </button>
              <button onClick={() => scrollToSection("faq")} className="text-left text-[#5C564F] hover:text-brand-purple transition-colors cursor-pointer">
                - FAQs
              </button>
            </div>

            {/* Legal / address info */}
            <div className="flex flex-col gap-2.5 text-[#5C564F]">
              <h4 className="text-[#2D2A26] font-extrabold tracking-wider uppercase text-[10px] mb-1">CONTACT LABS</h4>
              <p className="font-sans leading-relaxed">
                Kidrove Tech Labs Pvt Ltd.<br />
                Vasant Kunj tech hub, Delhi, India
              </p>
              <a href="mailto:support@kidrove.com" className="hover:text-brand-purple transition-colors leading-relaxed font-mono">
                support@kidrove.com
              </a>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-brand-purple/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} Kidrove Tech Labs. All Rights Reserved.</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-purple">Privacy Policy</a>
              <span>&bull;</span>
              <a href="#" className="hover:text-brand-purple">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Call-to-action button for desktop/mobile scrolling */}
      {showFloatingCta && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
          {/* Scroll to Top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-10 h-10 rounded-full bg-white border border-brand-purple/20 text-[#5C564F] hover:text-[#2D2A26] flex items-center justify-center shadow-lg hover:bg-stone-50 transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>

          {/* Quick Enrol floating pill button */}
          <button
            onClick={() => scrollToSection("register")}
            className="px-5 h-12 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan text-[#1C1917] border border-[#C59B27]/20 font-bold text-sm shadow-lg shadow-brand-purple/15 flex items-center gap-2 group cursor-pointer"
            id="floating-cta-pill"
          >
            <Sparkles className="w-4 h-4 text-amber-600 group-hover:rotate-12 transition-transform" />
            <span>Enrol Now</span>
          </button>
        </div>
      )}
    </div>
  );
}
