"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Clock, Mail, CalendarCheck, Plus, Minus, ArrowRight } from "lucide-react";

/* ── FAQ data ───────────────────────────────────────────────── */
const FAQS = [
  {
    q: "How does Creatrix work?",
    a: "You tell us what you need, we understand your requirements, discuss the scope and expectations, and then build the solution for you.",
  },
  {
    q: "What services do you offer?",
    a: "We offer custom digital services including web design, web development, UI/UX, and other technology solutions based on your requirements.",
  },
  {
    q: "Can you work with small businesses and individuals?",
    a: "Absolutely. We work with individuals, startups, and small businesses to turn their requirements into practical digital solutions.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the scope and complexity of the project. Once we understand your requirements, we'll give you a clear timeline before we begin.",
  },
  {
    q: "How can I get started?",
    a: "Simply fill out our contact form or reach out to us directly. Tell us what you need, and we'll get back to you to discuss the project.",
  },
];

/* ── Accordion item ─────────────────────────────────────────── */
function FaqItem({ q, a, open, onToggle }) {
  return (
    <div
      className={`border-b border-[#1e1e1e] last:border-0 transition-colors duration-200 ${open ? "" : ""}`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-4 text-left group"
      >
        <span className={`text-sm font-medium transition-colors duration-200 ${open ? "text-white" : "text-[#bbb] group-hover:text-white"}`}>
          {q}
        </span>
        <span className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center
                          transition-all duration-300 ${open ? "border-[#39ff14] bg-[#39ff14]/10" : "border-[#333]"}`}>
          {open
            ? <Minus size={12} className="text-[#39ff14]" />
            : <Plus  size={12} className="text-[#666]" />
          }
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{   height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-[#666] text-sm pb-4 leading-relaxed pr-8">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Main ───────────────────────────────────────────────────── */
export default function MapSection() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const [openFaq, setOpenFaq] = useState(null);
  return (
    <section ref={ref} className="px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto">

        {/* ── Three-column grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-4"  >

          {/* AVAILABILITY */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="bg-\[#111\] border border-\[#222\] rounded-2xl p-6"
          >
            <p className="text-[#39ff14] text-xs font-bold tracking-widest uppercase">
              We&apos;re Available
            </p>

            {/* Schedule items */}
            <div className="flex flex-col gap-5">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-[#161616] border border-[#2a2a2a]
                                flex items-center justify-center shrink-0">
                  <Clock size={16} className="text-[#39ff14]" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">Monday – Saturday</p>
                  <p className="text-[#666] text-xs mt-0.5">10:00 AM – 8:00 PM</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-[#161616] border border-[#2a2a2a]
                                flex items-center justify-center shrink-0">
                  <Mail size={16} className="text-[#39ff14]" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">Sunday</p>
                  <p className="text-[#666] text-xs mt-0.5">On important conversations :)</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-[#161616] border border-[#2a2a2a]
                                flex items-center justify-center shrink-0">
                  <CalendarCheck size={16} className="text-[#39ff14]" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">
                    We usually respond within{" "}
                    <span className="text-[#39ff14]">24 hours.</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#111] border border-[#222] rounded-2xl p-6 min-h-\[500px\]"
          >
            <p className="text-[#39ff14] text-xs font-bold tracking-widest uppercase">
              FAQ
            </p>

            <div className="flex flex-col">
              {FAQS.map((item, i) => (
                <FaqItem
                  key={i}
                  q={item.q}
                  a={item.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
