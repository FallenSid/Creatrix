import Reveal from "@/components/ui/Reveal";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ data }) {
  return (
    <section
      aria-labelledby="more-projects-title"
      className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10 max-w-2xl sm:mb-14">
        <Reveal as="p" className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-brand">
          {data.eyebrow}
        </Reveal>
        <Reveal
          as="h2"
          delay={0.05}
          className="mt-4 text-[clamp(2.25rem,6vw,4rem)] font-black leading-[1.02] tracking-tight"
        >
          <span id="more-projects-title">{data.heading}</span>
        </Reveal>
        <Reveal as="p" delay={0.1} className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          {data.description}
        </Reveal>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {data.items.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
