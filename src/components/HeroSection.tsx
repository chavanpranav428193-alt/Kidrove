import { motion } from "motion/react";
import { Sparkles, Trophy, Play, Star, Code, Bot, Cpu } from "lucide-react";

interface HeroSectionProps {
  onEnrollClick: () => void;
}

export default function HeroSection({ onEnrollClick }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-[#FCFBF7]"
    >
      {/* Background Glowing Champagne & Gold Blobs */}
      <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] bg-brand-purple rounded-full blur-[140px] opacity-[0.14] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] w-[45vw] h-[45vw] bg-brand-cyan rounded-full blur-[150px] opacity-[0.12] pointer-events-none" />
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[30vw] h-[30vw] bg-brand-orange rounded-full blur-[160px] opacity-[0.06] pointer-events-none" />

      {/* Luxury Dot Grid Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#bca87a20_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Top Tagline Badges */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-[#8C6F3B] text-xs font-semibold tracking-wide uppercase mb-6 shadow-sm"
            >
              <Cpu className="w-3.5 h-3.5 animate-spin-[spin_3s_linear_infinite] text-[#8C6F3B]" />
              <span>Co-created with Tech Experts from top IITs</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-purple animate-ping inline-block" />
            </motion.div>

            {/* Title with Gradients */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-[#2D2A26] tracking-tight leading-tight mb-4"
              id="hero-title"
            >
              AI & Robotics <br />
              <span className="bg-gradient-to-r from-brand-orange via-brand-purple to-brand-cyan bg-clip-text text-transparent">
                Summer Workshop
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl sm:text-2xl font-bold text-[#4c443c] mb-6 font-display"
              id="hero-subtitle"
            >
              Build, Code &amp; Create the Future with AI
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-[#6B655B] text-sm sm:text-base max-w-xl mb-8 leading-relaxed font-sans"
              id="hero-desc"
            >
              The ultimate 4-week online sandbox for minds of age 8 to 14. Your child will design robots, code visual AI models, understand neural networks conceptually, and earn an official certificate. No prior experience needed!
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onEnrollClick}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-purple to-brand-cyan text-[#1C1917] font-bold font-display shadow-lg shadow-brand-purple/20 flex items-center justify-center gap-2 group cursor-pointer border border-[#C59B27]/20"
                id="hero-primary-cta"
              >
                <span>Enroll Now</span>
                <Sparkles className="w-5 h-5 text-[#8C6F3B] group-hover:rotate-12 transition-transform" />
              </motion.button>

              <button
                onClick={() => {
                  const el = document.getElementById("details");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-[#F3EFE7] border border-brand-purple/25 text-[#2D2A26] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                id="hero-secondary-cta"
              >
                <span>View Schedule</span>
                <Play className="w-4 h-4 text-[#8C6F3B]" />
              </button>
            </motion.div>

            {/* Highlights Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 flex flex-wrap justify-center lg:justify-start gap-6 border-t border-brand-purple/15 pt-8 w-full"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-brand-purple/20 text-[#8C6F3B] flex items-center justify-center">
                  <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                </div>
                <div className="text-left">
                  <p className="text-[#2D2A26] font-extrabold text-sm tracking-tight leading-none">4.9/5 Rating</p>
                  <p className="text-xs text-[#6B655B] mt-1 font-semibold">From 1,200+ parent reviews</p>
                </div>
              </div>

              <div className="w-px h-10 bg-brand-purple/15 hidden sm:block" />

              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-brand-purple/20 text-[#8C6F3B] flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-amber-600" />
                </div>
                <div className="text-left">
                  <p className="text-[#2D2A26] font-extrabold text-sm tracking-tight leading-none">Global Certificate</p>
                  <p className="text-xs text-[#6B655B] mt-1 font-semibold">Recognized by secondary boards</p>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Interactive Hero Illustration Screen */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 60, delay: 0.2 }}
              className="relative w-full max-w-[420px] aspect-square rounded-3xl bg-white border border-brand-purple/25 p-6 shadow-2xl overflow-hidden backdrop-blur-md"
              id="hero-illustration-box"
            >
              {/* Inner screen content */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-purple via-brand-cyan to-brand-orange" />
              
              {/* Fake Window Controls */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <span className="text-[10px] font-mono text-[#8C6F3B] font-bold">KIDROVE_COGNITIVE_BOT.SH</span>
              </div>

              {/* Central Robot Floating Graphic */}
              <div className="relative h-44 flex items-center justify-center">
                
                {/* Orbital Rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute w-40 h-44 rounded-full border-2 border-dashed border-brand-purple/20 flex items-center justify-center opacity-75"
                />
                
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute w-32 h-34 rounded-full border border-dashed border-brand-cyan/20 flex items-center justify-center opacity-65"
                />

                {/* Main animated bot illustration in SVG */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 w-28 h-28 bg-[#FAF6EE] border-2 border-brand-purple/20 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Bot className="w-14 h-14 text-[#8C6F3B]" />
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }} 
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-1 -right-1 w-6 h-6 bg-brand-purple/20 border border-brand-purple/40 rounded-full flex items-center justify-center"
                  >
                    <Sparkles className="w-3 h-3 text-[#c59b27]" />
                  </motion.div>
                </motion.div>

                {/* Floating Micro elements */}
                <motion.div
                  animate={{ x: [-15, 15, -15], y: [-5, 5, -5] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="absolute left-6 top-6 bg-[#FCFAF2] border border-brand-purple/30 text-[#8C6F3B] text-xs font-mono px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-sm"
                >
                  <Code className="w-3 h-3" />
                  <span>neural.train()</span>
                </motion.div>

                <motion.div
                  animate={{ x: [10, -10, 10], y: [15, -15, 15] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="absolute right-6 bottom-4 bg-[#FCFAF2] border border-brand-purple/30 text-[#8C6F3B] text-xs font-mono px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-sm"
                >
                  <Code className="w-3 h-3" />
                  <span>bot.drive()</span>
                </motion.div>
              </div>

              {/* High Contrast Code Window */}
              <div className="font-mono text-[11px] bg-stone-900 border border-brand-purple/20 rounded-xl p-4 mt-4 text-left shadow-lg text-[#F4F2EB]">
                <div className="text-brand-purple flex items-center gap-1.5 mb-1 font-bold">
                  <span>❯ init_project("KidroveSummerAI")</span>
                </div>
                <div className="text-stone-400">
                  <span>[OK] Core hardware modules connected!</span>
                </div>
                <p className="text-brand-cyan flex items-center gap-1.5 mt-2 font-bold">
                  <span>❯ output: </span>
                  <span className="text-[#F4F2EB] animate-pulse">"Future Inventor Spotted!"</span>
                </p>
              </div>

            </motion.div>

            {/* Glowing ring overlay behind item */}
            <div className="absolute -z-10 w-[240px] h-[240px] rounded-full bg-brand-cyan/20 filter blur-3xl pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
