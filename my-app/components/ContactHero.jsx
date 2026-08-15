"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
    User, Mail, Building2, Tag, PenLine,
    Send, Lock, MessageSquare, Zap, Shield, Users,
} from "lucide-react";

/* ── Feature pills ───────────────────────────────────────────── */
const FEATURES = [
    { icon: MessageSquare, title: "Clear Communication", sub: "We keep you updated throughout the project." },
    { icon: Zap, title: "Quick Response", sub: "We reply within 24 hours." },
    { icon: Shield, title: "Confidentiality", sub: "Your information stays safe." },
    { icon: Users, title: "Client Focused", sub: "We build around your requirements, not a one-size-fits-all solutions." },
];

/* ── Reusable animated input ─────────────────────────────────── */
function Field({
    icon: Icon,
    placeholder,
    type = "text",
    name,
}) {
    const [focused, setFocused] = useState(false);
    
    return (
        <div
            className={`flex items-center gap-3 bg-[#161616] border rounded-lg px-4 py-3 transition-all duration-300 ${focused ? "border-[#39ff14] shadow-[0_0_12px_rgba(57,255,20,0.2)]" : "border-[#2a2a2a]"
                }`}
        >
            <Icon
                size={16}
                className={`shrink-0 transition-colors duration-300 ${focused ? "text-[#39ff14]" : "text-[#555]"}`}
            />
            <input
                type={type}
                name={name}
                placeholder={placeholder}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                className="flex-1 bg-transparent text-white text-sm placeholder-[#555] outline-none"
            />
        </div>
    );
}

/* ── Animated textarea ───────────────────────────────────────── */
function TextareaField() {
    const [focused, setFocused] = useState(false);

    return (
        <div
            className={`flex gap-3 bg-[#161616] border rounded-lg px-4 py-3 transition-all duration-300 ${focused ? "border-[#39ff14] shadow-[0_0_12px_rgba(57,255,20,0.2)]" : "border-[#2a2a2a]"
                }`}
        >
            <PenLine
                size={16}
                className={`shrink-0 mt-1 transition-colors duration-300 ${focused ? "text-[#39ff14]" : "text-[#555]"}`}
            />
            <textarea
                name="message"
                placeholder="Tell us about the problem or idea you want to discuss..."
                rows={5}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                className="flex-1 bg-transparent text-white text-sm placeholder-[#555] outline-none resize-none"
            />
        </div>
    );
}


/* ── Shared variants ─────────────────────────────────────────── */
const makeVariants = (delay) => ({
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
});

/* ── Main export ─────────────────────────────────────────────── */
export default function ContactHero() {
    const ref = useRef(null);
    const formRef = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");
    async function handleSubmit(e) {
  e.preventDefault();
  setLoading(true);

  try {
    await emailjs.sendForm(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      formRef.current,
      {
        publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      }
    );

    setStatus("Email sent successfully!");
    formRef.current.reset();
    setSubmitted(true);
  } catch (error) {
    console.error("EmailJS Error:", error);
    setStatus("Failed to send email.");
    setSubmitted(false);
  } finally {
    setLoading(false);
  }
}
    const leftRef = useRef(null);

  const leftInView = useInView(leftRef, { once: true, margin: '-60px' });

    return (
        <section
            id="contact"
            ref={ref}
            className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
            {/* Background glow blobs */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
            </div>

            <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                {/* ── LEFT ── */}
                <div className="flex flex-col gap-8">

                    {/* Tag */}
                    <motion.p
                        variants={makeVariants(0)}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        className="text-[#39ff14] text-sm font-semibold tracking-widest uppercase"
                    >
                        Let&apos;s Connect
                    </motion.p>

                   
                   <div ref={leftRef} className="space-y-8">
                               <div>
                                 
                                 <motion.h2
                                   className="text-3xl sm:text-4xl font-bold text-white leading-snug"
                                   initial={{ opacity: 0, y: 20 }}
                                   animate={leftInView ? { opacity: 1, y: 0 } : {}}
                                   transition={{ duration: 0.6, delay: 0.1 }}
                                 >
                                     Let's Build Something Meaningful
.
                                 </motion.h2>
                               </div>
                   
                               <motion.a
                                 href="#"
                                 className="inline-flex items-center gap-2 text-[#39ff14] text-sm font-semibold group"
                                 initial={{ opacity: 0 }}
                                 animate={leftInView ? { opacity: 1 } : {}}
                                 transition={{ duration: 0.5, delay: 0.72 }}
                                 whileHover={{ x: 4 }}
                               >
                                 Tell us what you need
                               </motion.a>
                             </div>

                    {/* Subtext */}
                    <motion.p
                        variants={makeVariants(0.2)}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        className="text-[#8a8a8a] text-base sm:text-lg leading-relaxed max-w-md"
                    >
                        Have a project in mind?<br />
                        Need a website, application, or custom digital solution?<br />
                        Tell us what you're looking for and let's build it together.<br />
                        and new opportunities.
                    </motion.p>

                    {/* Feature grid */}
                    <motion.div
                        variants={makeVariants(0.3)}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2"
                    >
                        {FEATURES.map(({ icon: Icon, title, sub }, i) => (
                            <motion.div
                                key={title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
                                whileHover={{ scale: 1.04, borderColor: "#39ff14" }}
                                className="flex flex-col items-start gap-3 bg-[#111] border border-[#222]
                           rounded-xl p-4 cursor-default transition-colors duration-300
                           hover:shadow-[0_0_16px_rgba(57,255,20,0.12)]"
                            >
                                <div className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a]
                                flex items-center justify-center">
                                    <Icon size={16} className="text-[#39ff14]" />
                                </div>
                                <div>
                                    <p className="text-white text-xs font-semibold leading-snug">{title}</p>
                                    <p className="text-[#666] text-xs mt-0.5">{sub}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* ── RIGHT – form ── */}
                <div className="relative">
                    {/* <FloatingBadge /> */}

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-[#111] border border-[#222] rounded-2xl p-6 sm:p-8
                       shadow-[0_8px_60px_rgba(0,0,0,0.6)]"
                    >
                        <p className="text-[#39ff14] text-xs font-bold tracking-widest uppercase mb-6">
                            Send Us a Message
                        </p>

                        {submitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center gap-4 py-12 text-center"
                            >
                                <div className="w-16 h-16 rounded-full bg-[#39ff14]/10 border border-[#39ff14]
                                flex items-center justify-center">
                                    <Send size={24} className="text-[#39ff14]" />
                                </div>
                                <h3 className="text-white text-xl font-bold">Message Sent!</h3>
                                <p className="text-[#8a8a8a] text-sm max-w-xs">
                                    Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="mt-2 text-[#39ff14] text-sm font-medium underline underline-offset-4"
                                >
                                    Send another message
                                </button>
                            </motion.div>
                        ) : (
                            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Field icon={User} placeholder="Your Name" name="name" />
                                    <Field icon={Mail} placeholder="Email Address" name="email" type="email" />
                                </div>
                                <Field icon={Building2} placeholder="Company / Business Name" name="company" />
                                <Field icon={Tag} placeholder="Subject" name="subject" />
                                <TextareaField />

                                <motion.button
                                    type="submit"
                                    disabled={loading}
                                    whileHover={{ scale: 1.02, boxShadow: "0 0 32px rgba(57,255,20,0.5)" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full flex items-center justify-center gap-3 bg-[#39ff14] text-black
                             font-bold py-4 rounded-xl text-base transition-all duration-200
                             disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                                >
                                    {loading ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                                                <circle className="opacity-25" cx="12" cy="12" r="10"
                                                    stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                            </svg>
                                            Sending…
                                        </span>
                                    ) : (
                                        <>
                                            Send Message
                                            <span className="w-7 h-7 rounded-full bg-black/20 flex items-center justify-center">
                                                <Send size={14} />
                                            </span>
                                        </>
                                    )}
                                </motion.button>

                                <p className="flex items-center justify-center gap-2 text-[#555] text-xs">
                                    <Lock size={11} />
                                    We respect your privacy. No spam, ever.
                                </p>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
