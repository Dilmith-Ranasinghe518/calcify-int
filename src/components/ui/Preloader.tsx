"use client";

import { useEffect, useRef, useState } from "react";
import { finishIntro, markIntroPending } from "@/lib/intro";

/**
 * Intro loading overlay — a short boot sequence on every full page load.
 *
 * Kept lightweight and non-blocking (never locks scroll, capped tightly) so
 * Core Web Vitals (LCP and INP) remain fast while preserving the boot beat.
 */
const SESSION_KEY = "calcify:intro-shown";
const TIMING = {
  first: { min: 450, cap: 850 },
  repeat: { min: 250, cap: 450 },
};

export default function Preloader() {
  const [active, setActive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [pct, setPct] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      // Private mode / storage disabled — treat as unseen, still capped.
    }
    const { min, cap } = seen ? TIMING.repeat : TIMING.first;

    // Synchronous, so effects further down the tree (the hero crystal) see it.
    markIntroPending();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia only exists on client
    setActive(true);

    const started = performance.now();
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      setPct(100);
      setLeaving(true);
      finishIntro();
      // Matches the exit wipe in globals.css.
      window.setTimeout(() => setActive(false), 550);
    };

    const tick = () => {
      const p = Math.min((performance.now() - started) / min, 1);
      setPct(Math.round((1 - Math.pow(1 - p, 2.2)) * 100));
      if (p < 1 && !done) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    const onLoad = () => {
      window.setTimeout(finish, Math.max(0, min - (performance.now() - started)));
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad);
    const capTimer = window.setTimeout(finish, cap);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(capTimer);
      if (raf.current) cancelAnimationFrame(raf.current);
      if (!done) finishIntro();
    };
  }, []);

  if (!active) return null;

  // Boot log lines surface as the counter passes their threshold.
  const log = [
    [8, "resolving modules"],
    [34, "compiling interface"],
    [62, "connecting the lattice"],
    [88, "ready"],
  ] as const;

  return (
    <div
      // Not a focus trap and not announced: the page beneath is the real
      // content, and this disappears on its own.
      aria-hidden="true"
      className="preloader"
      data-leaving={leaving}
    >
      <div className="preloader-word">
        {"calcify".split("").map((c, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.05}s` }}>
            {c}
          </span>
        ))}
        <i />
      </div>
      <div className="preloader-count">{String(pct).padStart(3, "0")}</div>
      <ul className="preloader-log">
        {log.map(([at, text]) => (
          <li key={text} data-on={pct >= at}>
            <span>›</span> {text} {pct >= at && <em>ok</em>}
          </li>
        ))}
      </ul>
      <div className="preloader-rail">
        <i style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
    </div>
  );
}
