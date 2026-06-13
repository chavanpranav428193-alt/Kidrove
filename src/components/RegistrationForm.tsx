import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, User, Mail, Phone, Users, ShieldAlert, Sparkles } from "lucide-react";
import { EnquiryForm } from "../types";

export default function RegistrationForm() {
  const [formData, setFormData] = useState<EnquiryForm>({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statsCount, setStatsCount] = useState<number>(47); // Dynamic live stats counter
  const [glowRing, setGlowRing] = useState(false);

  // Fetch registered counters from database backend
  useEffect(() => {
    const fetchCounters = async () => {
      try {
        const res = await fetch("/api/stats");
        if (res.ok) {
          const json = await res.json();
          if (json && typeof json.count === "number") {
            setStatsCount(json.count);
          }
        }
      } catch (err) {
        // ignore fallback is great
      }
    };
    fetchCounters();
  }, [loading]);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      tempErrors.name = "Full Name is required.";
    } else if (formData.name.length < 2) {
      tempErrors.name = "Name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Email Address is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please input a valid email address.";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone Number is required.";
    } else if (!/^[+]?[0-9\s-]{10,15}$/.test(formData.phone.replace(/[^0-9]/g, ''))) {
      tempErrors.phone = "Phone must be a valid 10-digit number.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({ success: true, message: data.message });
        setFormData({ name: "", email: "", phone: "" });
        setGlowRing(true);
        setTimeout(() => setGlowRing(false), 3000);
      } else {
        setStatus({
          success: false,
          message: data.message || "Something went wrong. Please check fields.",
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        success: false,
        message: "Unable to connect to the server. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="register" className="py-24 bg-[#FAF9F5] relative overflow-hidden border-t border-brand-purple/10">
      {/* Background circular gradients */}
      <div className="absolute top-[10%] left-[-10%] w-[35vw] h-[35vw] bg-brand-cyan rounded-full blur-[150px] opacity-[0.05] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[35vw] h-[35vw] bg-brand-purple rounded-full blur-[150px] opacity-[0.05] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Direct Value Propositions & Live Enrollment Tracker */}
          <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left">
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-mono text-brand-purple tracking-widest uppercase mb-3 font-bold"
            >
              Secure a Slot
            </motion.p>
            
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#2D2A26] tracking-tight leading-tight">
              Begin Your Child’s <br />
              <span className="bg-gradient-to-r from-brand-orange via-brand-purple to-brand-cyan bg-clip-text text-transparent">
                Tech Leadership Journey
              </span>
            </h2>

            <p className="text-[#5C564F] mt-4 text-xs sm:text-sm leading-relaxed max-w-lg mb-8 font-semibold">
              Submit your quick enquiry details. Our dedicated education counselor will reach out to you within 2 business hours over phone or WhatsApp to finalize enrollment, batch selection, and discount keys.
            </p>

            {/* Live Social Proof Badge */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-4">
              <motion.div
                animate={glowRing ? { scale: [1, 1.05, 1], boxShadow: ["0 0 10px rgba(197,155,39,0.1)", "0 0 25px rgba(197,155,39,0.3)", "0 0 10px rgba(197,155,39,0.1)"] } : {}}
                transition={{ duration: 1, repeat: glowRing ? 2 : 0 }}
                className="bg-white border border-brand-purple/15 p-4 rounded-2xl flex items-center gap-3 shadow-sm"
              >
                <div className="w-9 h-9 rounded-full bg-brand-cyan/15 flex items-center justify-center text-brand-purple animate-pulse">
                  <Users className="w-5 h-5 text-brand-purple" />
                </div>
                <div className="text-left font-mono">
                  <p className="text-[#2D2A26] text-lg font-extrabold leading-none">{statsCount}</p>
                  <p className="text-[10px] text-[#6B655B] mt-1 uppercase tracking-widest font-bold">Active Enquiries Today</p>
                </div>
              </motion.div>

              <div className="bg-brand-purple/5 border border-brand-purple/20 p-4 rounded-2xl flex items-center gap-3 shadow-sm">
                <div className="w-9 h-9 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                  <Sparkles className="w-5 h-5 text-brand-purple" />
                </div>
                <div className="text-left font-mono">
                  <p className="text-[#2D2A26] text-lg font-extrabold leading-none">Only 8 Slots</p>
                  <p className="text-[10px] text-[#6B655B] mt-1 uppercase tracking-widest font-bold">Remaining in Batch A</p>
                </div>
              </div>
            </div>

            {/* Satisfaction Guarantee */}
            <span className="text-[11px] text-[#827A71] font-mono mt-2 block lg:text-left text-center">
              * Fully refundable program up to 1st session. Learn risk free.
            </span>

          </div>

          {/* Right Column: Actual Form Container */}
          <div className="lg:col-span-6 flex justify-center">
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-[480px] rounded-3xl bg-white border border-brand-purple/20 p-6 sm:p-8 shadow-2xl"
              id="registration-form-box"
            >
              
              {/* Colored tag on top of the form */}
              <div className="absolute top-0 left-10 right-10 h-1.5 bg-gradient-to-r from-brand-cyan to-brand-purple rounded-b-xl" />

              <h3 className="font-display font-extrabold text-xl text-[#2D2A26] mb-1 tracking-tight" id="form-heading">
                Express Interest &amp; Enroll
              </h3>
              <p className="text-[#6B655B] text-xs mb-6 leading-relaxed leading-normal">
                Fill in the forms carefully. Rest assured, your contact data remains encrypted.
              </p>

              {/* Form submit element */}
              <form onSubmit={handleSubmit} className="space-y-4" id="enquiry-html-form">
                
                {/* Full Name field */}
                <div>
                  <label htmlFor="name-input" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#4C463F] mb-1.5">
                    Parent / Guardian Full Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                      <User className="w-4 h-4 text-brand-purple" />
                    </div>
                    <input
                      type="text"
                      id="name-input"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Kumar"
                      className={`w-full bg-[#FCFAF5] border rounded-xl pl-10 pr-4 py-3 text-sm text-stone-900 placeholder-[#A0988E] focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                        errors.name
                          ? "border-red-500 focus:ring-red-500/15"
                          : "border-brand-purple/20 focus:border-brand-purple focus:ring-brand-purple/15"
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p className="text-red-600 text-xs mt-1 font-mono flex items-center gap-1 font-bold">
                      <ShieldAlert className="w-3.5 h-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Address field */}
                <div>
                  <label htmlFor="email-input" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#4C463F] mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                      <Mail className="w-4 h-4 text-brand-purple" />
                    </div>
                    <input
                      type="email"
                      id="email-input"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. parent@example.com"
                      className={`w-full bg-[#FCFAF5] border rounded-xl pl-10 pr-4 py-3 text-sm text-stone-900 placeholder-[#A0988E] focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                        errors.email
                          ? "border-red-500 focus:ring-red-500/15"
                          : "border-brand-purple/20 focus:border-brand-purple focus:ring-brand-purple/15"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-600 text-xs mt-1 font-mono flex items-center gap-1 font-bold">
                      <ShieldAlert className="w-3.5 h-3.5" /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone Number Field */}
                <div>
                  <label htmlFor="phone-input" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#4C463F] mb-1.5">
                    Phone Number (Whatsapp Preferred) *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                      <Phone className="w-4 h-4 text-brand-purple" />
                    </div>
                    <input
                      type="tel"
                      id="phone-input"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                      className={`w-full bg-[#FCFAF5] border rounded-xl pl-10 pr-4 py-3 text-sm text-stone-900 placeholder-[#A0988E] focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                        errors.phone
                          ? "border-red-500 focus:ring-red-500/15"
                          : "border-brand-purple/20 focus:border-brand-purple focus:ring-brand-purple/15"
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-600 text-xs mt-1 font-mono flex items-center gap-1 font-bold">
                      <ShieldAlert className="w-3.5 h-3.5" /> {errors.phone}
                    </p>
                  )}
                </div>

                {/* Internal Server validation feedback */}
                {status && !status.success && (
                  <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl flex items-center gap-2 font-bold">
                    <ShieldAlert className="w-4.5 h-4.5 shrink-0 text-red-600" />
                    <span>{status.message}</span>
                  </div>
                )}

                {/* Submit button with loader */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  type="submit"
                  className="w-full bg-gradient-to-r from-brand-purple to-brand-cyan text-[#1C1917] py-3.5 rounded-xl font-bold font-display shadow-lg shadow-brand-purple/15 flex items-center justify-center gap-2 cursor-pointer border border-[#C59B27]/25 disabled:opacity-50 disabled:cursor-not-allowed text-sm mt-6"
                  id="submit-enquiry-btn"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-stone-800/30 border-t-stone-800 rounded-full animate-spin" />
                      <span>Validating credentials...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Enquiry Request</span>
                      <Send className="w-4 h-4 text-stone-900" />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Success Feedback Popup inside form box */}
              <AnimatePresence>
                {status && status.success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute inset-0 bg-white/95 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center text-center z-20 backdrop-blur-md"
                    id="success-popup"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-6 shadow-sm">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600 animate-bounce" />
                    </div>
                    
                    <h4 className="font-display font-bold text-2xl text-[#2D2A26] tracking-tight mb-2">
                      Request Confirmed!
                    </h4>
                    
                    <p className="text-[#5C564F] text-sm leading-relaxed max-w-sm mb-6 leading-normal">
                      {status.message} Our student Counselor is preparing your customized roadmap right now.
                    </p>

                    <button
                      onClick={() => setStatus(null)}
                      className="px-6 py-2.5 rounded-xl bg-brand-purple/10 hover:bg-brand-purple/20 border border-brand-purple/25 text-[#8C6F3B] font-bold text-xs font-mono tracking-wider uppercase transition-colors cursor-pointer"
                    >
                      Fill another request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
