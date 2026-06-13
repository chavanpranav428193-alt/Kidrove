import { motion } from "motion/react";
import { GraduationCap, Clock, Laptop, Ticket, CalendarDays } from "lucide-react";
import { WorkshopCard } from "../types";

export default function DetailsSection() {
  const cards: WorkshopCard[] = [
    {
      id: "age",
      label: "Age Group",
      value: "8–14 Years",
      subValue: "Beginner Friendly",
      icon: "GraduationCap",
      color: "purple",
    },
    {
      id: "duration",
      label: "Duration",
      value: "4 Weeks",
      subValue: "2 Hours / Session",
      icon: "Clock",
      color: "cyan",
    },
    {
      id: "mode",
      label: "Mode",
      value: "Online",
      subValue: "Live Interactive",
      icon: "Laptop",
      color: "emerald",
    },
    {
      id: "fee",
      label: "Fee",
      value: "₹2,999",
      subValue: "All inclusive price",
      icon: "Ticket",
      color: "orange",
    },
    {
      id: "start",
      label: "Start Date",
      value: "15 July 2026",
      subValue: "Seats Filling Fast",
      icon: "CalendarDays",
      color: "blue",
    },
  ];

  // Helper mapping colors exclusively to White & Gold theme variations
  const getColorClasses = (color: string) => {
    switch (color) {
      case "purple":
        return {
          bg: "bg-white border-brand-purple/20 group-hover:border-brand-purple/45",
          iconBg: "bg-brand-purple/10 text-brand-purple",
          glow: "group-hover:shadow-[0_10px_30px_rgba(197,155,39,0.08)]",
          badge: "bg-brand-purple/10 text-brand-orange font-bold",
        };
      case "cyan":
        return {
          bg: "bg-white border-brand-cyan/25 group-hover:border-brand-purple/50",
          iconBg: "bg-brand-cyan/15 text-[#8C6F3B]",
          glow: "group-hover:shadow-[0_10px_30px_rgba(197,155,39,0.08)]",
          badge: "bg-brand-cyan/15 text-brand-orange font-bold",
        };
      case "emerald":
        return {
          bg: "bg-white border-brand-purple/20 group-hover:border-brand-purple/45",
          iconBg: "bg-brand-purple/10 text-brand-purple",
          glow: "group-hover:shadow-[0_10px_30px_rgba(197,155,39,0.08)]",
          badge: "bg-brand-purple/10 text-brand-orange font-bold",
        };
      case "orange":
        return {
          bg: "bg-white border-brand-orange/20 group-hover:border-brand-purple/45",
          iconBg: "bg-brand-orange/10 text-brand-orange",
          glow: "group-hover:shadow-[0_10px_30px_rgba(197,155,39,0.08)]",
          badge: "bg-brand-orange/10 text-[#8C6F3B] font-bold",
        };
      case "blue":
      default:
        return {
          bg: "bg-white border-brand-purple/20 group-hover:border-brand-purple/45",
          iconBg: "bg-brand-purple/10 text-[#8C6F3B]",
          glow: "group-hover:shadow-[0_10px_30px_rgba(197,155,39,0.08)]",
          badge: "bg-brand-purple/10 text-brand-orange font-bold",
        };
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "GraduationCap":
        return <GraduationCap className="w-6 h-6" />;
      case "Clock":
        return <Clock className="w-6 h-6" />;
      case "Laptop":
        return <Laptop className="w-6 h-6" />;
      case "Ticket":
        return <Ticket className="w-6 h-6" />;
      case "CalendarDays":
      default:
        return <CalendarDays className="w-6 h-6" />;
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100 }
    },
  };

  return (
    <section id="details" className="py-24 bg-[#F4F2EB] relative border-b border-brand-purple/10">
      {/* Background light rays */}
      <div className="absolute top-[20%] right-[10%] w-[25vw] h-[25vw] bg-brand-cyan rounded-full blur-[130px] opacity-[0.06] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono text-brand-purple tracking-widest uppercase mb-3 font-bold"
          >
            Course Structure
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-[#2D2A26] tracking-tight"
          >
            Workshop Crash Specs
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#5C564F] mt-3 text-sm sm:text-base leading-relaxed"
          >
            Designed carefully to match school workloads. High interaction levels combined with structured pacing to keep young minds excited.
          </motion.p>
        </div>

        {/* Specs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {cards.map((c) => {
            const cls = getColorClasses(c.color);
            return (
              <motion.div
                key={c.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group flex flex-col justify-between p-6 rounded-2xl border transition-all duration-300 ${cls.bg} ${cls.glow}`}
                id={`detail-card-${c.id}`}
              >
                <div>
                  {/* Card Icon */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${cls.iconBg}`}>
                    {getIcon(c.icon)}
                  </div>

                  {/* Labels and values */}
                  <p className="text-xs font-mono text-[#6B655B] uppercase tracking-widest mb-1.5 font-bold">{c.label}</p>
                  <p className="text-xl font-display font-bold text-[#2D2A26] tracking-tight leading-none mb-1">
                    {c.value}
                  </p>
                </div>

                <div className="mt-4 border-t border-brand-purple/10 pt-3">
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${cls.badge}`}>
                    {c.subValue}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
