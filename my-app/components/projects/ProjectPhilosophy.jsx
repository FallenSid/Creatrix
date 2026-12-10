"use client";

import { Code2, PenTool, Rocket, Target } from "lucide-react";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { philosophy } from "@/data/projects";

const ICONS = { target: Target, pen: PenTool, code: Code2, rocket: Rocket };

export default function ProjectPhilosophy() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-20">
      <div className="grid gap-12 border-t border-white/10 pt-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal as="h2" className="text-[clamp(2rem,4.5vw,3.25rem)] font-black leading-[1.05] tracking-tight">
            {philosophy.headingLines.map((l) => (
              <span key={l} className="block text-white">
                {l}
              </span>
            ))}
            <span className="mt-1 block text-brand drop-shadow-[0_0_22px_rgba(57,255,20,0.35)]">
              {philosophy.highlight}
            </span>
          </Reveal>
          <Reveal as="p" delay={0.1} className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
            {philosophy.description}
          </Reveal>
        </div>

        <Stagger
          as="ul"
          className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-0"
          stagger={0.1}
        >
          {philosophy.principles.map((p, i) => {
            const Icon = ICONS[p.icon];
            return (
              <StaggerItem
                as="li"
                key={p.title}
                className="group lg:border-l lg:border-white/10 lg:px-6"
              >
                <Icon
                  size={26}
                  strokeWidth={1.6}
                  className="text-brand transition-transform duration-300 group-hover:-translate-y-1 group-hover:drop-shadow-[0_0_10px_rgba(57,255,20,0.7)]"
                  aria-hidden
                />
                <h3 className="mt-4 text-base font-bold text-white">
                  <span className="mr-1.5 font-mono text-brand">0{i + 1}.</span>
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
