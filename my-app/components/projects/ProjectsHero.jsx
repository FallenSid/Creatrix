"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Braces, CalendarDays, Layers } from "lucide-react";
import GridBackground from "@/components/ui/GridBackground";
import { EASE } from "@/components/ui/Reveal";
import { projectsMeta } from "@/data/projects";

const ICONS = { layers: Layers, braces: Braces, calendar: CalendarDays };

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const particles = [
  { top: "18%", left: "62%", size: 4, delay: 0 },
  { top: "72%", left: "48%", size: 3, delay: 1.2 },
  { top: "30%", left: "92%", size: 5, delay: 2.1 },
  { top: "82%", left: "80%", size: 3, delay: 0.6 },
];

function FloatingPlates() {
  const plates = [
    { rotate: -14, x: -60, y: 30, opacity: 0.35, z: 0 },
    { rotate: -6, x: -20, y: 10, opacity: 0.6, z: 1 },
    { rotate: 4, x: 20, y: -10, opacity: 1, z: 2 },
  ];
  return (
    <div className="relative mx-auto aspect-square w-[min(78vw,380px)] lg:w-[460px]" aria-hidden>
      {plates.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.85, rotate: p.rotate - 10 }}
          animate={{ opacity: p.opacity, scale: 1, rotate: p.rotate, x: p.x, y: p.y }}
          transition={{ duration: 1.1, delay: 0.3 + i * 0.15, ease: EASE }}
          className="absolute inset-[12%] grid place-items-center rounded-[2rem] border border-brand/50 bg-gradient-to-br from-brand/15 via-[#0b110b] to-black shadow-[0_0_60px_rgba(57,255,20,0.25),inset_0_0_40px_rgba(57,255,20,0.08)]"
          style={{ zIndex: p.z }}
        >
          {i === plates.length - 1 && (
            <Image
              src="/images/creatrix-logo.jpeg"
              alt=""
              width={120}
              height={120}
              unoptimized
              className="h-28 w-28 rounded-full drop-shadow-[0_0_24px_rgba(57,255,20,0.7)] sm:h-32 sm:w-32"
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}

export default function ProjectsHero() {
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
      <GridBackground glow="right" />

      {particles.map((p, i) => (
        <span
          key={i}
          aria-hidden
          className="animate-float-y absolute hidden rounded-full bg-brand shadow-[0_0_12px_#39FF14] sm:block"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="lg:col-span-7"
        >
          <motion.p
            variants={item}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-brand sm:text-xs"
          >
            {projectsMeta.eyebrow}
          </motion.p>

          <h1 className="mt-6 text-[clamp(3rem,10vw,6.5rem)] font-black leading-[0.98] tracking-tight">
            <motion.span variants={item} className="block text-white">
              Things we&apos;ve
            </motion.span>
            <motion.span variants={item} className="block text-white">
              built into
            </motion.span>
            <motion.span
              variants={item}
              className="block text-brand drop-shadow-[0_0_30px_rgba(57,255,20,0.35)]"
            >
              reality.
            </motion.span>
          </h1>

          <motion.p variants={item} className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {projectsMeta.heroDescription}
          </motion.p>

          <motion.ul
            variants={item}
            className="mt-8 flex flex-col gap-3 text-sm text-white/85 sm:flex-row sm:flex-wrap sm:items-center sm:gap-0"
          >
            {projectsMeta.heroInfo.map((info, i) => {
              const Icon = ICONS[info.icon];
              return (
                <li
                  key={info.label}
                  className={`flex items-center gap-2.5 sm:px-5 ${
                    i === 0 ? "sm:pl-0" : "sm:border-l sm:border-white/10"
                  }`}
                >
                  <Icon size={18} className="text-white/70" aria-hidden />
                  {info.label}
                </li>
              );
            })}
          </motion.ul>
        </motion.div>

        <div className="lg:col-span-5">
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <FloatingPlates />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
