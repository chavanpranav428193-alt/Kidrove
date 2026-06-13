import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Phone, Sparkles, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF9F5]/90 backdrop-blur-xl border-b border-brand-purple/15 py-3 shadow-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-cyan flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:rotate-12 transition-transform duration-300">
                <Cpu className="w-5 h-5 text-stone-900" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#2D2A26] flex items-center gap-1.5 leading-none">
                  Kidrove
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-purple/10 text-brand-purple font-semibold border border-brand-purple/20">
                    Summer '26
                  </span>
                </span>
                <span className="text-[10px] text-[#827A71] font-mono tracking-wider mt-0.5 font-bold">AI & ROBOTICS LAB</span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
              <button
                onClick={() => scrollToSection("details")}
                className="text-[#4C463F] hover:text-brand-purple transition-colors cursor-pointer"
              >
                Schedule & Details
              </button>
              <button
                onClick={() => scrollToSection("outcomes")}
                className="text-[#4C463F] hover:text-brand-purple transition-colors cursor-pointer"
              >
                What You'll Learn
              </button>
              <button
                onClick={() => scrollToSection("why")}
                className="text-[#4C463F] hover:text-brand-purple transition-colors cursor-pointer"
              >
                Why Choose Us
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-[#4C463F] hover:text-brand-purple transition-colors cursor-pointer"
              >
                FAQs
              </button>
            </div>

            {/* CTA Buttons */}
            <div className="hidden sm:flex items-center gap-4">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 text-xs font-mono font-bold text-[#5C564F] hover:text-brand-purple transition-colors"
                id="contact-phone"
              >
                <div className="w-8 h-8 rounded-full bg-brand-purple/5 flex items-center justify-center border border-brand-purple/10 group-hover:bg-brand-purple/10">
                  <Phone className="w-3.5 h-3.5 text-brand-purple" />
                </div>
                <span>+91 98765 43210</span>
              </a>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("register")}
                className="relative overflow-hidden group bg-gradient-to-r from-brand-purple to-brand-cyan text-[#2D2A26] px-5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-brand-purple/10 flex items-center gap-1 border border-brand-purple/20 cursor-pointer"
                id="nav-enroll-btn"
              >
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Enroll Now</span>
              </motion.button>
            </div>

            {/* Mobile Menu Trigger */}
            <div className="md:hidden flex items-center gap-3">
              <a
                href="tel:+919876543210"
                className="sm:hidden text-[#4C463F] hover:text-brand-purple"
              >
                <Phone className="w-5 h-5 text-brand-purple" />
              </a>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-[#4C463F] hover:text-[#2D2A26] p-1 cursor-pointer"
                aria-label="Toggle menu"
                id="mobile-menu-toggle"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-[#FAF9F5] border-b border-brand-purple/10 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-4">
                <button
                  onClick={() => scrollToSection("details")}
                  className="block w-full text-left py-2 font-semibold text-[#4C463F] hover:text-[#2D2A26] border-b border-brand-purple/10"
                >
                  Schedule & Details
                </button>
                <button
                  onClick={() => scrollToSection("outcomes")}
                  className="block w-full text-left py-2 font-semibold text-[#4C463F] hover:text-[#2D2A26] border-b border-brand-purple/10"
                >
                  What You'll Learn
                </button>
                <button
                  onClick={() => scrollToSection("why")}
                  className="block w-full text-left py-2 font-semibold text-[#4C463F] hover:text-[#2D2A26] border-b border-brand-purple/10"
                >
                  Why Choose Us
                </button>
                <button
                  onClick={() => scrollToSection("faq")}
                  className="block w-full text-left py-2 font-semibold text-[#4C463F] hover:text-[#2D2A26]"
                >
                  FAQs
                </button>

                <div className="pt-4 flex flex-col gap-4 border-t border-brand-purple/10">
                  <a
                    href="tel:+919876543210"
                    className="flex items-center gap-3 text-sm font-mono font-bold text-[#4C463F]"
                  >
                    <Phone className="w-4 h-4 text-brand-purple" />
                    <span>+91 98765 43210</span>
                  </a>

                  <button
                    onClick={() => scrollToSection("register")}
                    className="w-full text-center bg-gradient-to-r from-brand-purple to-brand-cyan text-stone-900 py-3 rounded-xl font-bold font-display shadow-md flex items-center justify-center gap-2 border border-brand-purple/20 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-stone-900" />
                    Enroll Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
