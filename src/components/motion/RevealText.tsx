"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Tag = "h1" | "h2" | "h3" | "p" | "div" | "span";

/**
 * Line-by-line mask reveal: each line rises out of its own clipped row.
 *
 * Renders unclipped at rest during SSR and when JS is unavailable so search
 * crawlers, AI extractors, and no-JS browsers always see the full heading.
 */
export default function RevealText({
  lines,
  as = "h2",
  className = "",
  delay = 0,
  onMount = false,
  label,
}: {
  lines: ReactNode[];
  as?: Tag;
  className?: string;
  /** Seconds before the first line starts. */
  delay?: number;
  /** Animate on mount instead of when scrolled into view (for heroes). */
  onMount?: boolean;
  label?: string;
}) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- progressive enhancement after hydration
    setMounted(true);
  }, []);

  const MotionTag = motion[as];
  // Never clip `onMount` hero titles during initial paint (protects LCP).
  const animateInView = mounted && !reduced && !onMount;

  const trigger = animateInView
    ? { initial: "hidden", whileInView: "shown", viewport: { once: true, amount: 0.35 } }
    : { initial: false };

  return (
    <MotionTag className={className} aria-label={label} {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="reveal-line">
          <motion.span
            className="reveal-line-inner"
            variants={
              animateInView
                ? {
                    hidden: { y: "140%", rotate: 2.5 },
                    shown: {
                      y: "0%",
                      rotate: 0,
                      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: delay + i * 0.08 },
                    },
                  }
                : undefined
            }
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
