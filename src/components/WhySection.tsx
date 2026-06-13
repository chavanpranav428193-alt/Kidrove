import { motion } from "motion/react";
import { Smile, Zap, Trophy, ShieldCheck, HeartHandshake, Compass } from "lucide-react";
import { WhyPoint } from "../types";

export default function WhySection() {
  const points: WhyPoint[] = [
    {
      id: "fun",
      title: "Fun Learning Approach",
      description: "Interactive educational gamification that keeps kids asking for more, not looking at clocks.",
      icon: "Smile",
      color: "bg-white border-brand-purple/20 text-brand-purple",
    },
    {
      id: "project",
      title: "Project-Based Coding",
      description: "Every theoretical module ends with setting up a playable experiment that they can immediately share.",
      icon: "Zap",
      color: "bg-white border-brand-cyan/25 text-[#8C6F3B]",
    },
    {
      id: "sessions",
      title: "Interactive Live Classes",
      description: "No boring recorded loops! Real-time doubt clearances with visual workspace reviews with teachers.",
      icon: "Compass",
      color: "bg-white border-brand-purple/20 text-brand-purple",
    },
    {
      id: "cert",
      title: "Certificates Provided",
      description: "Official Kidrove certificate and milestone portfolio dashboard for high school admissions value.",
      icon: "Trophy",
      color: "bg-white border-brand-orange/20 text-brand-orange",
    },
    {
      id: "real",
      title: "Real-world Applications",
      description: "Explaining actual AI use-cases, from driverless vehicles to speech synthesis, using fun examples.",
      icon: "HeartHandshake",
      color: "bg-white border-brand-purple/20 text-[#8C6F3B]",
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Smile":
        return <Smile className="w-6 h-6 animate-pulse" />;
      case "Zap":
        return <Zap className="w-6 h-6" />;
      case "Trophy":
        return <Trophy className="w-6 h-6 text-amber-500" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6" />;
      case "HeartHandshake":
        return <HeartHandshake className="w-6 h-6" />;
      case "Compass":
      default:
        return <Compass className="w-6 h-6" />;
    }
  };

  return (
    <section id="why" className="py-24 bg-[#F4F2EB] relative border-t border-brand-purple/10">
      {/* Background glow shadow */}
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[35vw] h-[35vw] bg-brand-cyan rounded-full blur-[160px] opacity-[0.05] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono text-brand-purple tracking-widest uppercase mb-3 font-bold"
          >
            The Kidrove Experience
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-[#2D2A26] tracking-tight"
          >
            Why Kids Love This Workshop
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#5C564F] mt-3 text-sm sm:text-base leading-relaxed"
          >
            Empowering the next generation to shift from passive consumers of technology to active creators of smart systems.
          </motion.p>
        </div>

        {/* Benefits Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6" id="why-cards-container">
          {points.map((p, index) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, type: "spring", stiffness: 80 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`flex flex-col justify-between p-6 rounded-2xl bg-white border border-brand-purple/15 hover:border-brand-purple/40 hover:shadow-[0_10px_30px_rgba(197,155,39,0.06)] transition-all duration-300 lg:col-span-1`}
              id={`why-card-${p.id}`}
            >
              <div>
                {/* Visual Accent Circle */}
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-6 border bg-brand-purple/5 border-brand-purple/20 text-[#8C6F3B]`}>
                  {getIcon(p.icon)}
                </div>

                <h3 className="font-display font-bold text-base text-[#2D2A26] tracking-tight mb-2">
                  {p.title}
                </h3>
                <p className="text-[#5C564F] text-xs leading-relaxed leading-normal">
                  {p.description}
                </p>
              </div>

              {/* Little detail block at bottom */}
              <div className="mt-6 pt-3 border-t border-brand-purple/10 flex items-center justify-between text-[10px] text-[#827A71] font-mono">
                <span className="font-bold">0{index + 1} / INSPIRED</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
