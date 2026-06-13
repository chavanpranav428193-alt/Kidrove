import { ReactNode } from "react";
import { motion } from "motion/react";
import { BrainCircuit, Cpu, CodeXml, Layers, Lightbulb, CheckCircle2 } from "lucide-react";
import { LearningOutcome } from "../types";

export default function OutcomesSection() {
  const outcomes: (LearningOutcome & { icon: ReactNode; color: string })[] = [
    {
      id: "ai",
      title: "Basics of Artificial Intelligence",
      description: "Understand neural networks, machine learning algorithms, and deep learning conceptually using graphic scratch blocks and kid-friendly models.",
      icon: <BrainCircuit className="w-5 h-5 text-brand-purple" />,
      color: "from-brand-purple/10 to-brand-purple/5",
    },
    {
      id: "robotics",
      title: "Robotics Fundamentals",
      description: "Explore circuit design, telemetry sensors, microcontrollers, and actuator control systems using clean computer simulator models.",
      icon: <Cpu className="w-5 h-5 text-[#8C6F3B]" />,
      color: "from-brand-cyan/15 to-brand-cyan/5",
    },
    {
      id: "coding",
      title: "Hands-on Coding Projects",
      description: "Construct 5 playable visual projects, including voice controls, face recognition models, and custom smart helper bots.",
      icon: <CodeXml className="w-5 h-5 text-brand-purple" />,
      color: "from-brand-purple/10 to-brand-purple/5",
    },
    {
      id: "logical",
      title: "Logical Thinking Development",
      description: "Boost analytical comprehension and algorithmic flow logic. Empower kid resilience by turning errors into constructive puzzle-solving.",
      icon: <Layers className="w-5 h-5 text-[#8C6F3B]" />,
      color: "from-brand-cyan/15 to-brand-cyan/5",
    },
    {
      id: "creativity",
      title: "Creativity & Innovation Skills",
      description: "Convert abstract ideas into physical prototypes. Encourage students to solve real-world community problems with autonomous tech.",
      icon: <Lightbulb className="w-5 h-5 text-brand-purple" />,
      color: "from-brand-purple/10 to-brand-purple/5",
    },
  ];

  return (
    <section id="outcomes" className="py-24 bg-[#FCFBF7] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[30%] left-[5%] w-[30vw] h-[30vw] bg-brand-purple rounded-full blur-[140px] opacity-[0.05] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35vw] h-[35vw] bg-brand-cyan rounded-full blur-[160px] opacity-[0.05] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual progression simulation */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl bg-white border border-brand-purple/20 p-6 sm:p-8 shadow-xl"
              id="outcomes-visual-box"
            >
              <div className="absolute top-0 right-10 w-24 h-24 bg-brand-cyan/15 rounded-full blur-2xl -z-10" />
              
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-brand-purple/10">
                <div className="w-8 h-8 rounded-lg bg-brand-cyan/15 border border-brand-purple/20 text-brand-purple flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[#2D2A26] font-display font-extrabold text-base leading-tight">Student Milestone Checklist</h3>
                  <p className="text-[10px] text-[#827A71] font-mono mt-0.5 font-bold">SYLLABUS PROGRESSION</p>
                </div>
              </div>

              {/* Progress items */}
              <div className="space-y-6 animate-none">
                {[
                  { step: "01", name: "AI Explorers Sandbox", desc: "Train visual bots to detect expressions and hand gestures", status: "completed" },
                  { step: "02", name: "Robo-Code Drive Simulator", desc: "Logic loops, conditional branch instructions", status: "completed" },
                  { step: "03", name: "Neural Network Sandbox", desc: "Build neural paths physically using intuitive puzzle diagrams", status: "active" },
                  { step: "04", name: "The Grand AI Capstone Showdown", desc: "Independently create a kid assistant utility & pitch", status: "pending" },
                ].map((item, idx) => (
                  <div key={item.step} className="flex gap-4 relative">
                    {idx !== 3 && (
                      <div className={`absolute top-8 left-4 w-0.5 h-12 ${item.status === "completed" ? "bg-brand-cyan" : "bg-brand-purple/15"}`} />
                    )}
                    
                    <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 border z-10 ${
                      item.status === "completed" 
                        ? "bg-brand-cyan text-stone-900 border-brand-cyan"
                        : item.status === "active"
                        ? "bg-white text-brand-purple border-brand-purple shadow-sm animate-pulse font-extrabold border-2"
                        : "bg-stone-50 text-stone-400 border-brand-purple/15"
                    }`}>
                      {item.step}
                    </div>

                    <div>
                      <h4 className={`text-sm font-extrabold tracking-tight ${item.status === "completed" ? "text-[#5C564F]" : item.status === "active" ? "text-stone-900 font-extrabold" : "text-[#A0988E]"}`}>
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#6B655B] mt-1 leading-normal max-w-sm">
                        {item.desc}
                      </p>
                      {item.status === "active" && (
                        <span className="inline-block mt-2 text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 bg-brand-purple/10 text-brand-purple rounded border border-brand-purple/20">
                          Active Playground Project
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Outcomes list */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            
            <div className="mb-10 text-center lg:text-left">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs font-mono text-brand-purple tracking-widest uppercase mb-3 font-bold"
              >
                Practical Framework
              </motion.p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#2D2A26] tracking-tight">
                Curriculum Outcomes
              </h2>
              <p className="text-[#5C564F] mt-3 text-sm sm:text-base leading-relaxed max-w-xl">
                We believe in learning-by-doing. Rather than dry slides, our workshop delivers core logical concepts through gameplay and visual builders.
              </p>
            </div>

            {/* Outcomes checklist list */}
            <div className="space-y-4" id="learning-outcomes-list">
              {outcomes.map((outcome, index) => (
                <motion.div
                  key={outcome.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ x: 6 }}
                  className="p-5 rounded-2xl bg-white border border-brand-purple/10 hover:border-brand-purple/25 hover:bg-[#FAF9F5]/30 shadow-sm transition-all flex gap-4 text-left group"
                >
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-brand-purple/5 flex items-center justify-center border border-brand-purple/20 group-hover:scale-105 transition-transform">
                    {outcome.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-[#2D2A26] group-hover:text-brand-purple transition-colors">
                      {outcome.title}
                    </h3>
                    <p className="text-[#5C564F] text-xs sm:text-sm mt-1 leading-relaxed max-w-xl">
                      {outcome.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
