"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "@/components/ui/Reveal";
import TechStack from "./TechStack";

function CardImage({ image, name, rounded = "rounded-xl" }) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-black ${rounded}`}
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
    >
      <Image
        src={image.src}
        alt={image.alt || name}
        width={image.width}
        height={image.height}
        unoptimized={image.src.endsWith(".svg")}
        sizes="(min-width: 1024px) 560px, 100vw"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />
    </div>
  );
}

function ArrowBadge({ interactive }) {
  return (
    <span
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brand/50 text-brand transition-all duration-300 ${
        interactive ? "group-hover:bg-brand group-hover:text-black group-hover:shadow-[0_0_24px_rgba(57,255,20,0.5)]" : ""
      }`}
      aria-hidden
    >
      <ArrowUpRight
        size={18}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </span>
  );
}

function Footer({ project }) {
  const interactive = Boolean(project.liveUrl);
  return (
    <div className="mt-6 flex items-end justify-between gap-4">
      <TechStack items={project.tech} label="Tech" className="min-w-0 flex-1" />
      {!project.tech.length && (
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {interactive ? "View Project" : "Preview"}
        </span>
      )}
      <ArrowBadge interactive={interactive} />
    </div>
  );
}

function Wrapper({ project, className, children }) {
  const props = {
    className: `group relative block overflow-hidden border border-white/10 transition-all duration-500 hover:border-brand/60 hover:shadow-[0_0_44px_rgba(57,255,20,0.15)] ${className}`,
  };
  if (project.liveUrl) {
    return (
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name}`} {...props}>
        {children}
      </a>
    );
  }
  return <article {...props}>{children}</article>;
}

/** "hospitality" = clean, image-first. "editorial" = atmospheric, oversized numeral, serif title. */
export default function ProjectCard({ project, index = 0 }) {
  const editorial = project.variant === "editorial";

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: EASE }}
      className="h-full"
    >
      {editorial ? (
        <Wrapper project={project} className="h-full rounded-3xl bg-gradient-to-b from-[#0d120d] to-black">
          <div className="relative">
            <CardImage image={project.image} name={project.name} rounded="rounded-none" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <span
              aria-hidden
              className="absolute right-5 top-3 select-none text-7xl font-black leading-none text-transparent [-webkit-text-stroke:1px_rgba(57,255,20,0.55)] sm:text-8xl"
            >
              {project.number}
            </span>
          </div>
          <div className="relative -mt-16 p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand">{project.category}</p>
            <h3 className="mt-3 font-serif text-4xl font-medium italic tracking-wide text-white sm:text-5xl">
              {project.name}
            </h3>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/65">{project.description}</p>
            <Footer project={project} />
          </div>
        </Wrapper>
      ) : (
        <Wrapper project={project} className="h-full rounded-3xl bg-bg-2 p-4 sm:p-5">
          <CardImage image={project.image} name={project.name} />
          <div className="px-1 pb-1 pt-6 sm:px-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-lg font-bold text-brand">{project.number}</span>
              <span className="h-px w-8 bg-white/15" aria-hidden />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{project.category}</span>
            </div>
            <h3 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{project.name}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.description}</p>
            <Footer project={project} />
          </div>
        </Wrapper>
      )}
    </motion.div>
  );
}
