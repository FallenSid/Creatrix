"use client";

import { CheckCircle2, Info } from "lucide-react";
import ArrowButton from "@/components/ui/ArrowButton";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import ProjectPreview from "./ProjectPreview";
import ProjectFeatures from "./ProjectFeatures";
import TechStack from "./TechStack";

function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand">
      <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_8px_#39FF14]" />
      {children}
    </span>
  );
}

function ProjectName({ name, size = "xl" }) {
  const sizes = {
    xl: "text-[clamp(2.75rem,9vw,6.5rem)]",
    lg: "text-[clamp(2.5rem,6.5vw,4.75rem)]",
  };
  return (
    <Reveal as="h2" delay={0.05} className={`mt-5 font-black uppercase leading-[0.95] tracking-tight ${sizes[size]}`}>
      <span className="text-white">{name[0]}</span> <span className="text-brand drop-shadow-[0_0_24px_rgba(57,255,20,0.4)]">{name[1]}</span>
    </Reveal>
  );
}

function Actions({ project }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      {project.liveUrl ? (
        <ArrowButton href={project.liveUrl}>Explore Live Project</ArrowButton>
      ) : (
        <span className="inline-flex min-h-12 items-center justify-center rounded-xl border border-dashed border-white/15 px-5 py-3 text-sm text-muted">
          Live link coming soon
        </span>
      )}
      {project.caseStudyUrl && (
        <ArrowButton href={project.caseStudyUrl} variant="secondary" icon="book">
          Explore Case Study
        </ArrowButton>
      )}
    </div>
  );
}

/** Flagship layout: headline row, oversized preview, then features / tech / engineering. */
function Flagship({ project }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-brand/25 bg-gradient-to-b from-[#0b110b] to-bg-2 p-5 shadow-[0_0_80px_rgba(57,255,20,0.07)] sm:p-8 lg:p-12">
      <div aria-hidden className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand/15 blur-[120px]" />

      <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Reveal className="flex flex-wrap items-center gap-3">
            <Badge>{project.badge}</Badge>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {project.category}
            </span>
          </Reveal>
          <ProjectName name={project.name} size="xl" />
          <Reveal as="p" delay={0.1} className="mt-4 text-xl text-white/90 sm:text-2xl">
            {project.tagline}
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal delay={0.15}>
            <p className="text-[15px] leading-relaxed text-muted sm:text-base">{project.description}</p>
            <div className="mt-6">
              <Actions project={project} />
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-10 sm:mt-12">
        <ProjectPreview
          images={project.images}
          url={project.browserUrl}
          priority
          sizes="(min-width: 1280px) 1100px, 100vw"
        />
      </div>

      <div className="relative mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProjectFeatures features={project.features} layout="grid" />
        </div>
        <div className="flex flex-col gap-8 lg:col-span-5">
          <TechStack items={project.tech} />
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              Engineering Highlights
            </p>
            <Stagger as="ul" className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" stagger={0.05}>
              {project.engineering.map((e) => (
                <StaggerItem as="li" key={e} className="flex items-start gap-2.5 text-sm text-white/85">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                  {e}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Secondary layout: preview left, copy right — mirrored from the flagship. */
function Split({ project }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-bg-2 p-5 transition-colors duration-500 hover:border-brand/30 sm:p-8 lg:p-12">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-brand/10 blur-[120px]" />
      <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <ProjectPreview images={project.images} url={project.browserUrl} tone="soft" sizes="(min-width: 1024px) 700px, 100vw" />
        </div>

        <div className="order-1 flex flex-col lg:order-2 lg:col-span-5">
          <Reveal className="flex flex-wrap items-center gap-3">
            <Badge>{project.badge}</Badge>
          </Reveal>
          <Reveal as="p" className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {project.category}
          </Reveal>
          <ProjectName name={project.name} size="lg" />
          <Reveal as="p" delay={0.1} className="mt-3 text-xl text-white/90">
            {project.tagline}
          </Reveal>
          <Reveal as="p" delay={0.15} className="mt-4 text-[15px] leading-relaxed text-muted">
            {project.description}
          </Reveal>
        </div>
      </div>

      <div className="relative mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProjectFeatures features={project.features} layout="list" />
        </div>
        <div className="flex flex-col gap-7 lg:col-span-5">
          <Actions project={project} />
          <TechStack items={project.tech} />
          {project.safetyNote && (
            <Reveal className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <Info size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />
              <p className="text-xs leading-relaxed text-muted">{project.safetyNote}</p>
            </Reveal>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProject({ project, variant = "flagship" }) {
  return (
    <section
      id={project.id}
      aria-label={project.name.join(" ")}
      className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-6 sm:px-8 sm:py-8"
    >
      {variant === "flagship" ? <Flagship project={project} /> : <Split project={project} />}
    </section>
  );
}
