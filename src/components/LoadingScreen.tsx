"use client";

import { useEffect, useRef, useState } from "react";

import Moon from "@/components/Moon";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const LOAD_DURATION = 1700;
const FAILSAFE_DURATION = 4500;
const EXIT_DELAY = 280;
const EXIT_DURATION = 900;

export default function LoadingScreen() {
  const reduceMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [removed, setRemoved] = useState(false);
  const finished = useRef(false);

  useEffect(() => {
    document.body.classList.add("is-loading");
    return () => document.body.classList.remove("is-loading");
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      document.body.classList.remove("is-loading");
      return;
    }

    let frame = 0;
    let start: number | null = null;

    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      setProgress(100);
      window.setTimeout(() => setExiting(true), EXIT_DELAY);
    };

    const step = (now: number) => {
      if (finished.current) return;
      if (start === null) start = now;

      const elapsed = Math.min((now - start) / LOAD_DURATION, 1);
      const eased =
        elapsed < 0.5
          ? 2 * elapsed * elapsed
          : 1 - Math.pow(-2 * elapsed + 2, 2) / 2;

      setProgress(Math.round(eased * 100));

      if (elapsed < 1) {
        frame = window.requestAnimationFrame(step);
      } else {
        finish();
      }
    };

    frame = window.requestAnimationFrame(step);
    const failsafe = window.setTimeout(finish, FAILSAFE_DURATION);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(failsafe);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (!exiting) return;

    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");

    const timeout = window.setTimeout(() => setRemoved(true), EXIT_DURATION);
    return () => window.clearTimeout(timeout);
  }, [exiting]);

  if (reduceMotion || removed) return null;

  return (
    <div className={`loading-screen${exiting ? " is-done" : ""}`} aria-hidden="true">
      <div className="loading-screen__brand">
        <Moon size="fluid" className="loading-screen__moon" />
        <span>Lunar Legacy</span>
      </div>
      <p className="loading-screen__label mono">Assembling the archive</p>
      <div className="loading-screen__count">
        <span>{String(progress).padStart(3, "0")}</span>
        <sup>%</sup>
      </div>
      <div className="loading-screen__bar">
        <i style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </div>
  );
}
