"use client";

import { MotionConfig } from "framer-motion";

/** Respects the user's prefers-reduced-motion setting for every Framer Motion animation. */
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
