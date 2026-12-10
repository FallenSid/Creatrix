"use client";

import { motion } from "framer-motion";

/** Row of technology labels. Renders nothing when no confirmed technologies are provided. */
export default function TechStack({ items = [], label = "Tech Stack", className = "" }) {
  if (!items.length) return null;
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((t, i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            whileHover={{ y: -2 }}
            className="cursor-default rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-white/85 transition-colors duration-200 hover:border-brand/60 hover:bg-brand/10 hover:text-brand"
          >
            {t}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
