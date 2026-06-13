import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQItem } from "../types";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const faqs: FAQItem[] = [
    {
      id: "faq-1",
      question: "Who can join this workshop? Are there any prerequisites?",
      answer: "This workshop is custom-crafted specifically for children aged 8 to 14. Absolutely zero computer science background, coding, or math prerequisites are required! We start from absolute scratch and build up logic block-by-block using visual puzzle interfaces.",
    },
    {
      id: "faq-2",
      question: "Do kids need any special hardware or robot kits?",
      answer: "No special hardware or robotic parts kits are required to fully complete this workshop! All simulation modeling, logic flows, and hardware mockups are taught online through highly interactive, state-of-the-art computer sandboxes directly inside the browser.",
    },
    {
      id: "faq-3",
      question: "Will participants receive an official certificate?",
      answer: "Yes, absolutely! On successful completion of all core playground tasks and the final sandbox project, participants will be awarded a verified digital Certification of Robotics & AI Excellence from Kidrove, perfect for portfolios.",
    },
    {
      id: "faq-4",
      question: "What is the schedule? Do you record missed classes?",
      answer: "The workshop meets live twice a week for 2 hours per session (spanning over 4 weeks total). If your child has to miss a live session due to prior engagements, high-definition action logs, lesson summaries, and full sandbox video recordings are updated immediately on the parent's dashboard.",
    },
  ];

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#FCFBF7] relative border-t border-brand-purple/15">
      {/* Background shadow blobs */}
      <div className="absolute bottom-[20%] left-[-10%] w-[35vw] h-[35vw] bg-brand-purple rounded-full blur-[140px] opacity-[0.04] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono text-brand-purple tracking-widest uppercase mb-3 font-bold"
          >
            Got Questions?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-[#2D2A26] tracking-tight"
          >
            Frequently Asked Questions
          </motion.h2>
          <p className="text-[#5C564F] mt-3 text-sm sm:text-base leading-relaxed">
            Everything you need to know about enrollment, course schedules, and our interactive tutoring methods.
          </p>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-4" id="faq-accordion-group">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white border-brand-purple/40 shadow-[0_10px_30px_rgba(197,155,39,0.04)]"
                    : "bg-white/80 border-brand-purple/10 hover:bg-white hover:border-brand-purple/25"
                }`}
                id={`faq-item-${faq.id}`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-6 py-5 sm:py-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-start gap-3">
                    <MessageCircleQuestion className={`w-5 h-5 mt-1 shrink-0 transition-colors ${isOpen ? "text-brand-purple" : "text-[#A0988E]"}`} />
                    <span className="font-display font-bold text-sm sm:text-base text-[#2D2A26]">
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 text-[#8C6F3B]"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-[#5C564F] leading-relaxed pl-14 pr-10 border-t border-brand-purple/10">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
