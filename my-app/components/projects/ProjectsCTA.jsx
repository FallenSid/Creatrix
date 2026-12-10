"use client";

import { MessageCircle } from "lucide-react";
import ArrowButton from "@/components/ui/ArrowButton";
import Reveal from "@/components/ui/Reveal";
import { finalCta } from "@/data/projects";

const dots = [
  { top: "20%", left: "12%", s: 4, d: 0 },
  { top: "70%", left: "30%", s: 3, d: 1 },
  { top: "28%", left: "58%", s: 3, d: 2 },
  { top: "76%", left: "72%", s: 5, d: 0.5 },
  { top: "18%", left: "88%", s: 3, d: 1.5 },
];

export default function ProjectsCTA({ id }) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-8 sm:pb-28">
      <Reveal>
        <div className="group relative overflow-hidden rounded-[2rem] border border-brand/40 bg-gradient-to-br from-[#0a1a07] via-[#071006] to-bg-2 px-6 py-12 transition-shadow duration-500 hover:shadow-[0_0_70px_rgba(57,255,20,0.15)] sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
          <div aria-hidden className="animate-glow-pulse pointer-events-none absolute -left-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand/25 blur-[110px]" />
          {dots.map((d, i) => (
            <span
              key={i}
              aria-hidden
              className="animate-float-y absolute hidden rounded-full bg-brand/80 shadow-[0_0_10px_#39FF14] sm:block"
              style={{ top: d.top, left: d.left, width: d.s, height: d.s, animationDelay: `${d.d}s` }}
            />
          ))}

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-brand/50 bg-brand/10 text-brand shadow-[0_0_30px_rgba(57,255,20,0.2)] transition-transform duration-500 group-hover:rotate-[-6deg]">
                <MessageCircle size={28} aria-hidden />
              </span>
              <div>
                <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.05] tracking-tight">
                  <span className="block text-white">{finalCta.headingLines[0]}</span>
                  <span className="block text-brand drop-shadow-[0_0_20px_rgba(57,255,20,0.4)]">
                    {finalCta.headingLines[1]}
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/60">{finalCta.description}</p>
              </div>
            </div>
            <ArrowButton href={finalCta.href} className="w-full lg:w-auto lg:px-8 lg:py-4 lg:text-base">
              {finalCta.button}
            </ArrowButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
