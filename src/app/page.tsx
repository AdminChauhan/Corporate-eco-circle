"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, ArrowUpRight, ArrowRight, Sparkles,
  MessageSquare, Share2, Globe, Mail, MapPin, Film,
  Lightbulb, ShieldCheck, Cpu, Lock, Globe2, Rocket, Layers, Server,
  Users, Target, Zap, CheckCircle2, AlertCircle, Loader2,
  Briefcase, FileText
} from "lucide-react";

// REUSABLE 3D GOLD ANIMATED ICON WRAPPER
const Gold3DIcon = ({
  children,
  className = "",
  onClick,
  style
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}) => {
  return (
    <motion.div
      onClick={onClick}
      className={`cursor-pointer inline-flex items-center justify-center transition-all ${className}`}
      style={{ perspective: 1000, ...style }}
      whileHover={{ scale: 1.12, rotateX: 10, rotateY: -10 }}
      whileTap={{
        scale: 0.85,
        rotateY: 180,
        boxShadow: "0 0 35px #FAC106, inset 0 0 15px #FAC106",
        borderColor: "#FAC106"
      }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      {children}
    </motion.div>
  );
};

// WHY CORPORATE ECO CIRCLE PRINCIPLES DATA
const WHY_US_ITEMS = [
  { title: "Innovation", desc: "Relentless invention at the edge of what's possible.", icon: Lightbulb, color: "#FAC106", glow: "rgba(250, 193, 6, 0.25)" },
  { title: "Security", desc: "Encryption and protection engineered into every layer.", icon: ShieldCheck, color: "#4ADE80", glow: "rgba(74, 222, 128, 0.25)" },
  { title: "AI First", desc: "Intelligence woven into every experience we ship.", icon: Cpu, color: "#C084FC", glow: "rgba(192, 132, 252, 0.25)" },
  { title: "Privacy", desc: "Your data belongs to you. Always. By design.", icon: Lock, color: "#60A5FA", glow: "rgba(96, 165, 250, 0.25)" },
  { title: "Global Ready", desc: "Built for every language, region and culture.", icon: Globe2, color: "#38BDF8", glow: "rgba(56, 189, 248, 0.25)" },
  { title: "Future Proof", desc: "Architecture designed for the next decade, not the next year.", icon: Rocket, color: "#FB923C", glow: "rgba(251, 146, 60, 0.25)" },
  { title: "Modern Technology", desc: "A cutting-edge stack powering seamless experiences.", icon: Layers, color: "#F472B6", glow: "rgba(244, 114, 182, 0.25)" },
  { title: "Reliable Infrastructure", desc: "Planet-scale systems with uncompromising uptime.", icon: Server, color: "#F59E0B", glow: "rgba(245, 158, 11, 0.25)" }
];

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  // Form States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  // Form Submit Handler
  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus("idle");

    const formData = new FormData(e.currentTarget);

    // Web3Forms Access Key Integrated
    formData.append("access_key", "8e143a58-98d2-4fee-bce8-d7251759d90f");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setFormStatus("success");
        setStatusMessage("Message sent successfully! We will get back to you soon.");
        (e.target as HTMLFormElement).reset();
      } else {
        setFormStatus("error");
        setStatusMessage("Failed to send message. Please try again.");
      }
    } catch {
      setFormStatus("error");
      setStatusMessage("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#61210F] text-[#FDF0D5] relative overflow-hidden">
      <div className="dual-bg-glow" />
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-[#FDF0D5]/10 blur-3xl animate-float-1 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] rounded-full bg-[#FDF0D5]/10 blur-3xl animate-float-2 pointer-events-none" />

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 backdrop-blur-xl bg-[#61210F]/85 border-b border-[#FDF0D5]/15">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Gold3DIcon className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FAC106] via-[#DC92B3] to-[#CEA7C2] font-black text-[#61210F] text-base tracking-tight shadow-[0_8px_20px_rgba(250,193,6,0.3)] border border-[#FDF0D5]/40 transform -rotate-3">
              CEC
            </Gold3DIcon>
            <span className="font-extrabold text-xl sm:text-2xl tracking-wide text-[#FDF0D5]">
              Corporate Eco <span className="text-[#FAC106]">Circle</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#FDF0D5]/80">
            <a href="#hero" className="hover:text-[#FAC106] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#FAC106] transition-colors">About</a>
            <a href="#why-us" className="hover:text-[#FAC106] transition-colors">Why Us</a>
            <a href="#roadmap" className="hover:text-[#FAC106] transition-colors">Roadmap</a>
            <a href="#apps" className="hover:text-[#FAC106] transition-colors">Ecosystem</a>
            <a href="#contact" className="hover:text-[#FAC106] transition-colors">Contact</a>
          </nav>

          <a href="#why-us" className="hidden md:flex btn-3d-gold px-6 py-2.5 rounded-full font-extrabold text-sm items-center gap-2">
            Why Corporate Eco Circle <Gold3DIcon><ArrowUpRight className="w-4 h-4" /></Gold3DIcon>
          </a>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#FDF0D5] p-2 focus:outline-none">
            <Gold3DIcon>{isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" strokeWidth={2.5} />}</Gold3DIcon>
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4 border-t border-[#FDF0D5]/10 flex flex-col gap-4 text-center font-semibold pt-4"
            >
              <a href="#hero" onClick={() => setIsOpen(false)} className="hover:text-[#FAC106]">Home</a>
              <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-[#FAC106]">About</a>
              <a href="#why-us" onClick={() => setIsOpen(false)} className="hover:text-[#FAC106]">Why Us</a>
              <a href="#roadmap" onClick={() => setIsOpen(false)} className="hover:text-[#FAC106]">Roadmap</a>
              <a href="#apps" onClick={() => setIsOpen(false)} className="hover:text-[#FAC106]">Ecosystem</a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-[#FAC106]">Contact</a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section id="hero" className="relative z-10 pt-40 pb-16 px-4 sm:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="animate-float-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full card-3d mb-8 border border-[#AECEE5]/40">
          <Gold3DIcon><Sparkles className="w-4 h-4 text-[#FAC106]" /></Gold3DIcon>
          <span className="text-xs sm:text-sm text-[#AECEE5] font-bold tracking-widest uppercase"> 3D Smart Technology </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight max-w-4xl leading-tight text-[#FDF0D5]">
          Connecting People <br />
          <span className="bg-gradient-to-r from-[#FAC106] via-[#DC92B3] to-[#AECEE5] bg-clip-text text-transparent drop-shadow-md">
            Next Together
          </span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-6 text-base sm:text-xl text-[#FDF0D5]/80 max-w-2xl leading-relaxed">
          Corporate Eco Circle builds high-performance  Smart platforms optimized for secure messaging, viral media, and global communities.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-10 flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
          <a href="#why-us" className="btn-3d-gold w-full sm:w-auto px-9 py-4 rounded-full font-black text-base flex items-center justify-center gap-2">
            Explore Principles <Gold3DIcon><ArrowRight className="w-5 h-5" /></Gold3DIcon>
          </a>
          <a href="#contact" className="card-3d w-full sm:w-auto px-9 py-4 rounded-full font-bold text-base text-[#FDF0D5] hover:border-[#FAC106] text-center">
            Contact Us
          </a>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="relative z-10 py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-3d p-8 sm:p-12 rounded-3xl border border-[#FDF0D5]/20 backdrop-blur-xl relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs sm:text-sm font-bold text-[#FAC106] tracking-[0.2em] uppercase">About Corporate Eco Circle</span>
              <h2 className="text-3xl sm:text-5xl font-black text-[#FDF0D5] mt-2 leading-tight">
                Building the Next Generation of Sma Platforms
              </h2>
              <p className="text-[#FDF0D5]/80 text-base sm:text-lg mt-4 leading-relaxed font-medium">
                Corporate Eco Circle is dedicated to redefining how communities interact online. By combining cutting-edge engineering, zero-compromise encryption, and user-centric design, we create seamless digital ecosystems for messaging, media, and real-time collaboration.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="px-4 py-2 rounded-xl bg-[#FAC106]/15 border border-[#FAC106]/30 text-[#FAC106] text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                  <Gold3DIcon><Zap className="w-4 h-4" /></Gold3DIcon> High Performance
                </div>
                <div className="px-4 py-2 rounded-xl bg-[#AECEE5]/15 border border-[#AECEE5]/30 text-[#AECEE5] text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                  <Gold3DIcon><Target className="w-4 h-4" /></Gold3DIcon> Privacy Focused
                </div>
                <div className="px-4 py-2 rounded-xl bg-[#DC92B3]/15 border border-[#DC92B3]/30 text-[#DC92B3] text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                  <Gold3DIcon><Users className="w-4 h-4" /></Gold3DIcon> Secure Connection Community
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="card-3d p-6 rounded-2xl text-center border border-[#FDF0D5]/10 bg-[#61210F]/40">
                <h4 className="text-3xl sm:text-4xl font-black text-[#FAC106]">5+</h4>
                <p className="text-xs text-[#FDF0D5]/70 mt-2 font-semibold uppercase tracking-wider">Apps & Tools</p>
              </div>
              <div className="card-3d p-6 rounded-2xl text-center border border-[#FDF0D5]/10 bg-[#61210F]/40">
                <h4 className="text-3xl sm:text-4xl font-black text-[#AECEE5]">100%</h4>
                <p className="text-xs text-[#FDF0D5]/70 mt-2 font-semibold uppercase tracking-wider">Privacy Engine</p>
              </div>
              <div className="card-3d p-6 rounded-2xl text-center border border-[#FDF0D5]/10 bg-[#61210F]/40">
                <h4 className="text-3xl sm:text-4xl font-black text-[#DC92B3]">Global</h4>
                <p className="text-xs text-[#FDF0D5]/70 mt-2 font-semibold uppercase tracking-wider">Architecture</p>
              </div>
              <div className="card-3d p-6 rounded-2xl text-center border border-[#FDF0D5]/10 bg-[#61210F]/40">
                <h4 className="text-3xl sm:text-4xl font-black text-[#CEA7C2]">Next-Gen</h4>
                <p className="text-xs text-[#FDF0D5]/70 mt-2 font-semibold uppercase tracking-wider">AI Powered</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* WHY CORPORATE ECO CIRCLE SECTION */}
      <section id="why-us" className="relative z-10 py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold text-[#FAC106] tracking-[0.2em] uppercase">WHY CORPORATE ECO CIRCLE</span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FDF0D5] mt-2">
            Engineered for What's Next
          </h2>
          <p className="text-[#FDF0D5]/70 text-base sm:text-lg mt-3 font-medium">
            Eight principles that define how we build the future.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="card-3d p-7 rounded-3xl flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <Gold3DIcon
                    className="w-12 h-12 rounded-2xl mb-6"
                    style={{
                      backgroundColor: `${item.color}15`,
                      border: `1px solid ${item.color}40`,
                      boxShadow: `0 0 20px ${item.glow}`
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: item.color }} />
                  </Gold3DIcon>

                  <h3 className="text-xl font-bold text-[#FDF0D5] group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#FDF0D5]/70 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ROADMAP SECTION */}
      <section id="roadmap" className="relative z-10 py-24 px-4 sm:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-bold text-[#FAC106] tracking-widest uppercase">Strategic Vision</span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FDF0D5] mt-2">
            Product <span className="text-[#AECEE5]">Roadmap</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-1 timeline-line rounded-full hidden md:block" />

          <div className="space-y-16">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="w-full md:w-[45%] md:pr-6">
                <div className="card-3d p-8 rounded-3xl border-l-4 border-l-[#AECEE5] relative group">
                  <span className="text-xs font-black tracking-widest uppercase text-[#AECEE5]">PHASE 1</span>
                  <h3 className="text-3xl font-black text-[#FDF0D5] mt-1">REVU</h3>
                  <p className="text-sm text-[#FDF0D5]/70 mt-2 font-medium">Messaging Platform</p>
                  <div className="mt-6 inline-flex items-center px-4 py-1.5 rounded-full bg-[#AECEE5]/15 border border-[#AECEE5]/40 text-[#AECEE5] text-xs font-bold">🚀 Launching Soon</div>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-[#080B12] border-2 border-[#AECEE5] node-glow-blue hidden md:flex items-center justify-center text-[#AECEE5] z-10">
                <Gold3DIcon><MessageSquare className="w-5 h-5" /></Gold3DIcon>
              </div>
              <div className="w-full md:w-[45%]" />
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative flex flex-col md:flex-row-reverse items-center justify-between gap-8">
              <div className="w-full md:w-[45%] md:pl-6">
                <div className="card-3d p-8 rounded-3xl border-l-4 border-l-[#DC92B3] relative group">
                  <span className="text-xs font-black tracking-widest uppercase text-[#DC92B3]">PHASE 2</span>
                  <h3 className="text-3xl font-black text-[#FDF0D5] mt-1">VIRO</h3>
                  <p className="text-sm text-[#FDF0D5]/70 mt-2 font-medium">Social Media Platform</p>
                  <div className="mt-6 inline-flex items-center px-4 py-1.5 rounded-full bg-[#DC92B3]/15 border border-[#DC92B3]/40 text-[#DC92B3] text-xs font-bold">🚀 Launching Soon</div>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-[#080B12] border-2 border-[#DC92B3] node-glow-pink hidden md:flex items-center justify-center text-[#DC92B3] z-10">
                <Gold3DIcon><Film className="w-5 h-5" /></Gold3DIcon>
              </div>
              <div className="w-full md:w-[45%]" />
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="w-full md:w-[45%] md:pr-6">
                <div className="card-3d p-8 rounded-3xl border-l-4 border-l-[#FAC106] relative group">
                  <span className="text-xs font-black tracking-widest uppercase text-[#FAC106]">PHASE 3</span>
                  <h3 className="text-3xl font-black text-[#FDF0D5] mt-1">NOVRA</h3>
                  <p className="text-sm text-[#FDF0D5]/70 mt-2 font-medium">Communities Platform</p>
                  <div className="mt-6 inline-flex items-center px-4 py-1.5 rounded-full bg-[#FAC106]/15 border border-[#FAC106]/40 text-[#FAC106] text-xs font-bold">🚀 Launching Soon</div>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-[#080B12] border-2 border-[#FAC106] node-glow-gold hidden md:flex items-center justify-center text-[#FAC106] z-10">
                <Gold3DIcon><Globe className="w-5 h-5" /></Gold3DIcon>
              </div>
              <div className="w-full md:w-[45%]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ECOSYSTEM SECTION (APPLICATIONS & TOOLS) */}
      <section id="apps" className="relative z-10 py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-black text-[#FDF0D5]">
            Our Digital <span className="text-[#FAC106]">Ecosystem</span>
          </h2>
        </div>

        {/* CATEGORY 1: APPLICATIONS */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="px-4 py-1.5 rounded-full bg-[#FAC106]/15 border border-[#FAC106]/40 text-[#FAC106] text-xs font-black uppercase tracking-widest">
              Applications
            </span>
            <div className="h-[1px] flex-1 bg-[#FDF0D5]/15" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-3d p-8 rounded-3xl flex flex-col justify-between border-t-2 border-t-[#AECEE5]">
              <div>
                <Gold3DIcon className="w-16 h-16 rounded-2xl bg-[#AECEE5]/20 border border-[#AECEE5]/50 text-[#AECEE5] mb-6 shadow-[0_10px_25px_rgba(174,206,229,0.3)]">
                  <MessageSquare className="w-8 h-8" />
                </Gold3DIcon>
                <span className="text-xs font-bold text-[#AECEE5] uppercase tracking-widest"> Messaging Engine</span>
                <h3 className="text-3xl font-black text-[#FAFAF2] mt-1">REVU</h3>
                <p className="text-[#FDF0D5]/80 text-sm mt-3 leading-relaxed">
                  Ultra-fast, end-to-end encrypted messaging suite built for high-security team and community collaboration.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#FDF0D5]/10 flex items-center justify-between">
                <span className="text-xs text-[#DC92B3] font-bold"> Smart Encrypted Messaging </span>
                <Gold3DIcon className="w-10 h-10 rounded-full bg-[#AECEE5] text-[#61210F] font-bold shadow-lg"><ArrowUpRight className="w-5 h-5" /></Gold3DIcon>
              </div>
            </div>

            <div className="card-3d p-8 rounded-3xl flex flex-col justify-between border-t-2 border-t-[#DC92B3]">
              <div>
                <Gold3DIcon className="w-16 h-16 rounded-2xl bg-[#DC92B3]/20 border border-[#DC92B3]/50 text-[#DC92B3] mb-6 shadow-[0_10px_25px_rgba(220,146,179,0.3)]">
                  <Share2 className="w-8 h-8" />
                </Gold3DIcon>
                <span className="text-xs font-bold text-[#DC92B3] uppercase tracking-widest"> Social Media</span>
                <h3 className="text-3xl font-black text-[#FAFAF2] mt-1">VIRO</h3>
                <p className="text-[#FDF0D5]/80 text-sm mt-3 leading-relaxed">
                  Dynamic short-video and viral media network designed to give digital creators maximum global reach.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#FDF0D5]/10 flex items-center justify-between">
                <span className="text-xs text-[#FAC106] font-bold"> Social Media Creator </span>
                <Gold3DIcon className="w-10 h-10 rounded-full bg-[#DC92B3] text-[#61210F] font-bold shadow-lg"><ArrowUpRight className="w-5 h-5" /></Gold3DIcon>
              </div>
            </div>

            <div className="card-3d p-8 rounded-3xl flex flex-col justify-between border-t-2 border-t-[#CEA7C2]">
              <div>
                <Gold3DIcon className="w-16 h-16 rounded-2xl bg-[#CEA7C2]/20 border border-[#CEA7C2]/50 text-[#CEA7C2] mb-6 shadow-[0_10px_25px_rgba(206,167,194,0.3)]">
                  <Globe className="w-8 h-8" />
                </Gold3DIcon>
                <span className="text-xs font-bold text-[#CEA7C2] uppercase tracking-widest"> Global Media </span>
                <h3 className="text-3xl font-black text-[#FAFAF2] mt-1">NOVRA</h3>
                <p className="text-[#FDF0D5]/80 text-sm mt-3 leading-relaxed">
                  Next-generation web portal connecting worldwide users into interactive interest hubs and live forums.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#FDF0D5]/10 flex items-center justify-between">
                <span className="text-xs text-[#AECEE5] font-bold">Global Hub</span>
                <Gold3DIcon className="w-10 h-10 rounded-full bg-[#CEA7C2] text-[#61210F] font-bold shadow-lg"><ArrowUpRight className="w-5 h-5" /></Gold3DIcon>
              </div>
            </div>
          </div>
        </div>

        {/* CATEGORY 2: TOOLS */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="px-4 py-1.5 rounded-full bg-[#AECEE5]/15 border border-[#AECEE5]/40 text-[#AECEE5] text-xs font-black uppercase tracking-widest">
              Tools
            </span>
            <div className="h-[1px] flex-1 bg-[#FDF0D5]/15" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card-3d p-8 rounded-3xl flex flex-col justify-between border-t-2 border-t-[#FAC106]">
              <div>
                <Gold3DIcon className="w-16 h-16 rounded-2xl bg-[#FAC106]/20 border border-[#FAC106]/50 text-[#FAC106] mb-6 shadow-[0_10px_25px_rgba(250,193,6,0.3)]">
                  <Briefcase className="w-8 h-8" />
                </Gold3DIcon>
                <span className="text-xs font-bold text-[#FAC106] uppercase tracking-widest"> Corporate Workspace </span>
                <h3 className="text-3xl font-black text-[#FAFAF2] mt-1">HRMS</h3>
                <p className="text-[#FDF0D5]/80 text-sm mt-3 leading-relaxed">
                  Comprehensive human resource management system streamlining employee onboarding, attendance, payroll, and team operations.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#FDF0D5]/10 flex items-center justify-between">
                <span className="text-xs text-[#AECEE5] font-bold"> Smart Workspace Overview </span>
                <Gold3DIcon className="w-10 h-10 rounded-full bg-[#FAC106] text-[#61210F] font-bold shadow-lg"><ArrowUpRight className="w-5 h-5" /></Gold3DIcon>
              </div>
            </div>

            <div className="card-3d p-8 rounded-3xl flex flex-col justify-between border-t-2 border-t-[#AECEE5]">
              <div>
                <Gold3DIcon className="w-16 h-16 rounded-2xl bg-[#AECEE5]/20 border border-[#AECEE5]/50 text-[#AECEE5] mb-6 shadow-[0_10px_25px_rgba(174,206,229,0.3)]">
                  <FileText className="w-8 h-8" />
                </Gold3DIcon>
                <span className="text-xs font-bold text-[#AECEE5] uppercase tracking-widest"> Career & Hiring Utility</span>
                <h3 className="text-3xl font-black text-[#FAFAF2] mt-1">Resume Tracker</h3>
                <p className="text-[#FDF0D5]/80 text-sm mt-3 leading-relaxed">
                  Smart resume tracking and candidate screening tool built to organize applications, analyze profiles, and accelerate hiring workflows.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#FDF0D5]/10 flex items-center justify-between">
                <span className="text-xs text-[#DC92B3] font-bold">Smart Recruitment</span>
                <Gold3DIcon className="w-10 h-10 rounded-full bg-[#AECEE5] text-[#61210F] font-bold shadow-lg"><ArrowUpRight className="w-5 h-5" /></Gold3DIcon>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="relative z-10 py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#FDF0D5] mb-6">
              Connect With <span className="text-[#FAC106]">Corporate Eco Circle</span>
            </h2>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Gold3DIcon className="w-12 h-12 rounded-2xl card-3d text-[#FAC106]"><Mail className="w-6 h-6" /></Gold3DIcon>
                <div>
                  <p className="text-xs text-[#AECEE5] font-bold uppercase">Official Email</p>
                  <p className="text-[#FDF0D5] font-semibold">r80433194@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Gold3DIcon className="w-12 h-12 rounded-2xl card-3d text-[#DC92B3]"><MapPin className="w-6 h-6" /></Gold3DIcon>
                <div>
                  <p className="text-xs text-[#AECEE5] font-bold uppercase"> Loction  </p>
                  <p className="text-[#FDF0D5] font-semibold"> NCR India </p>
                </div>
              </div>
            </div>
          </div>

          <div className="card-3d p-8 rounded-3xl">
            <form className="flex flex-col gap-4" onSubmit={handleFormSubmit}>
              <input
                type="text"
                name="name"
                required
                className="w-full bg-[#61210F]/60 border border-[#FDF0D5]/30 rounded-xl px-4 py-3 text-[#FDF0D5] placeholder-[#FDF0D5]/50 focus:outline-none focus:border-[#FAC106]"
                placeholder="Your Name"
              />
              <input
                type="email"
                name="email"
                required
                className="w-full bg-[#61210F]/60 border border-[#FDF0D5]/30 rounded-xl px-4 py-3 text-[#FDF0D5] placeholder-[#FDF0D5]/50 focus:outline-none focus:border-[#FAC106]"
                placeholder="Your Email"
              />
              <textarea
                name="message"
                required
                rows={4}
                className="w-full bg-[#61210F]/60 border border-[#FDF0D5]/30 rounded-xl px-4 py-3 text-[#FDF0D5] placeholder-[#FDF0D5]/50 focus:outline-none focus:border-[#FAC106] resize-none"
                placeholder="Your Message"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-3d-gold py-3.5 rounded-xl font-black mt-2 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>Sending... <Loader2 className="w-5 h-5 animate-spin" /></>
                ) : (
                  "Send Message"
                )}
              </button>

              {formStatus === "success" && (
                <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {formStatus === "error" && (
                <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-sm font-semibold flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="relative z-10 border-t border-[#FDF0D5]/15 py-10 px-4 sm:px-8 bg-[#61210F]/90">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FAC106] to-[#DC92B3] flex items-center justify-center font-black text-[#61210F] text-xs">
              CEC
            </div>
            <span className="font-bold text-lg text-[#FDF0D5]">
              Corporate Eco <span className="text-[#FAC106]">Circle</span>
            </span>
          </div>

          <p className="text-xs text-[#FDF0D5]/60 text-center">
            © {new Date().getFullYear()} Corporate Eco Circle. All rights reserved. Built for what's next.
          </p>

          <div className="flex items-center gap-6 text-xs font-semibold text-[#FDF0D5]/80">
            <a href="#hero" className="hover:text-[#FAC106] transition-colors">Privacy Policy</a>
            <a href="#hero" className="hover:text-[#FAC106] transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </main>
  );
}