"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/components/ui/Reveal";

/**
 * Browser-style mockup around real project screenshots (local images only).
 * Multiple images render as switchable tabs. The image keeps its natural aspect ratio
 * (width/height come from the data file) so nothing is cropped.
 *
 * tone: "dark" (flagship) | "soft" (secondary feature, slightly different frame)
 */
export default function ProjectPreview({ images, url, tone = "dark", priority = false, sizes }) {
  const [active, setActive] = useState(0);
  const current = images[active];
  const soft = tone === "soft";

  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="group relative m-0"
    >
      {/* ambient glow behind the frame */}
      <div
        aria-hidden
        className={`absolute -inset-4 rounded-[2rem] bg-brand/20 blur-3xl transition-opacity duration-500 ${
          soft ? "opacity-30 group-hover:opacity-50" : "opacity-40 group-hover:opacity-70"
        }`}
      />

      <div
        className={`relative overflow-hidden border bg-[#0a0c0a] transition-all duration-500 group-hover:border-brand/60 group-hover:shadow-[0_0_50px_rgba(57,255,20,0.2)] ${
          soft ? "rounded-2xl border-white/15" : "rounded-2xl border-brand/40 shadow-[0_0_40px_rgba(57,255,20,0.12)]"
        }`}
      >
        {/* browser chrome */}
        <div className="flex items-center gap-3 border-b border-white/10 bg-[#121512] px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          {url && (
            <div className="mx-auto hidden max-w-xs flex-1 truncate rounded-md bg-black/40 px-3 py-1 text-center font-mono text-[11px] text-muted sm:block">
              {url}
            </div>
          )}
          {images.length > 1 && (
            <div className="ml-auto flex gap-1" role="tablist" aria-label="Screenshots">
              {images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    i === active
                      ? "bg-brand/15 text-brand"
                      : "text-muted hover:text-white"
                  }`}
                >
                  {img.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* screenshot — fixed aspect box from the first image prevents layout shift between tabs */}
        <div
          className="relative w-full overflow-hidden bg-black"
          style={{ aspectRatio: `${images[0].width} / ${images[0].height}` }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                priority={priority}
                unoptimized={current.src.endsWith(".svg")}
                sizes={sizes || "(min-width: 1024px) 60vw, 100vw"}
                className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </motion.div>
          </AnimatePresence>
          {/* subtle top sheen */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-transparent"
          />
        </div>
      </div>
    </motion.figure>
  );
}
