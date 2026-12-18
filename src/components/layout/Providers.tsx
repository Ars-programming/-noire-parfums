"use client";

import { MotionConfig } from "motion/react";

/** Global client providers. Motion follows the visitor's reduced-motion preference. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
