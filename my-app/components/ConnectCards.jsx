"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send, ArrowRight } from "lucide-react";

/* ── Social SVG icons ────────────────────────────────────────── */
function IconInstagram({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
    </svg>
  );
}
function IconLinkedin({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}
function IconYoutube({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.45A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 001.95-1.97A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
    </svg>
  );
}
function IconX({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

/* ── Data ───────────────────────────────────────────────────── */
const CARDS = [
  {
    icon: Mail,
    title: "Email Us",
    body: "Drop us an email anytime. We'll get back to you soon.",
    cta: "creatrix106@gmail.com",
    href: "mailto:creatrix106@gmail.com",
    socials: false,
  },
  {
    icon: Phone,
    title: "Call / WhatsApp",
    body: "Prefer talking? Let's connect directly.",
    cta: "+91 8081964829",
    href: "tel:+918081964829",
    socials: false,
  },
  
  {
    icon: Send,
    title: "Social Media",
    body: "Follow our journey and see what we're building.",
    cta: "",
    href: "",
    socials: true,
  },
];

const SOCIALS = [
  { Icon: IconInstagram, href: "#", label: "Instagram" },
  { Icon: IconLinkedin,  href: "#", label: "LinkedIn"  },
  { Icon: IconYoutube,   href: "#", label: "YouTube"   },
  { Icon: IconX,         href: "#", label: "X"         },
];

export default function ConnectCards() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#39ff14] text-xs font-bold tracking-widest uppercase mb-3"
          >
            Other Ways to Connect
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-white"
          >
            Choose what works best for{" "}
            <span className="text-[#39ff14] relative inline-block">
              you
              <motion.span
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#39ff14] origin-left"
              />
            </span>
          </motion.h2>
        </div>

        {/* Cards */}

        <div className="flex flex-wrap justify-center gap-4">
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"> */}
          {CARDS.map(({ icon: Icon, title, body, cta, href, socials }, i) => (
            <motion.div
            key={title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
               className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]
                 max-w-[320px]
                 flex flex-col gap-4 bg-[#111] border border-[#222]
                 rounded-2xl p-6 hover:border-[#39ff14]/40
                 transition-all duration-300
                 hover:shadow-[0_0_24px_rgba(57,255,20,0.1)] group"
              // className="flex flex-col gap-4 bg-[#111] border border-[#222] rounded-2xl p-6
              // hover:border-[#39ff14]/40 transition-all duration-300
              // hover:shadow-[0_0_24px_rgba(57,255,20,0.1)] group"
              >


              <div className="w-12 h-12 rounded-full bg-[#39ff14]/10 border border-[#39ff14]/30
                              flex items-center justify-center group-hover:bg-[#39ff14]/20
                              transition-colors duration-300">
                <Icon size={20} className="text-[#39ff14]" />
              </div>

              <div className="flex-1">
                <h3 className="text-white font-bold text-lg mb-1">{title}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{body}</p>
              </div>

              {socials ? (
                <div className="flex items-center gap-3 mt-auto pt-3 border-t border-[#1e1e1e]">
                  {SOCIALS.map(({ Icon: SIcon, href: sh, label }) => (
                    <a
                      key={label}
                      href={sh}
                      aria-label={label}
                      className="w-8 h-8 rounded-full bg-[#1a1a1a] border border-[#2a2a2a]
                                 flex items-center justify-center text-[#aaa]
                                 hover:border-[#39ff14] hover:bg-[#39ff14]/10
                                 hover:text-[#39ff14] transition-all duration-200"
                    >
                      <SIcon size={14} />
                    </a>
                  ))}
                </div>
              ) : (
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-2 text-[#39ff14] text-sm font-medium
                             mt-auto pt-3 border-t border-[#1e1e1e] group/link"
                >
                  <span className="truncate">{cta}</span>
                  <ArrowRight
                    size={14}
                    className="shrink-0 transition-transform duration-200 group-hover/link:translate-x-1"
                  />
                </a>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
