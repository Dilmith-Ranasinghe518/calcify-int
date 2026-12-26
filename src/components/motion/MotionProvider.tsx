"use client";

import { LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);

/**
 * Site-wide framer-motion setup. Components use the lightweight `m.*`
 * elements; the animation features arrive in a separate chunk after
 * hydration. `strict` makes any stray `motion.*` element throw in
 * development, so the full bundle can't creep back in unnoticed.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
