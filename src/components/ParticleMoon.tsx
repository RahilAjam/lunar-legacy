"use client";

import { useEffect, useRef } from "react";
import { animate } from "framer-motion";

import Moon from "@/components/Moon";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { createMoonRenderer } from "@/lib/moon-renderer";

const ASSEMBLY_MS = 2700;
const PAUSE_MS = 225;
const HANDOFF_SECONDS = 1.55;
const mix = (from: number, to: number, value: number) => from + (to - from) * value;

let introPlayed = false;

type ParticleMoonProps = {
  className?: string;
  decorative?: boolean;
  opening?: boolean;
  particlesOnly?: boolean;
};

export default function ParticleMoon({
  className = "",
  decorative = true,
  opening = false,
  particlesOnly = false,
}: ParticleMoonProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const skipAction = useRef<(() => void) | null>(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    let renderer: ReturnType<typeof createMoonRenderer>;
    try {
      renderer = createMoonRenderer(canvas, opening ? 76 : 52);
    } catch {
      return;
    }

    let frame = 0;
    let visible = true;
    let disposed = false;
    let intro = opening && !reduceMotion && !introPlayed
      && !window.location.hash && window.scrollY < 8;
    let start: number | undefined;
    let textureReady = false;
    let lastPercent = -1;
    let handoffProgress = 0;
    let handoffMotion: ReturnType<typeof animate> | undefined;
    if (intro) host.dataset.phase = "assembly";

    const finishIntro = () => {
      if (!intro) return;
      intro = false;
      introPlayed = true;
      handoffMotion?.stop();
      delete host.dataset.phase;
      renderer.resize();
    };

    const render = (now: number) => {
      if (start === undefined) start = now;
      const elapsed = now - start;
      let assembly = 1;
      let x = host.clientWidth / 2;
      let y = host.clientHeight / 2;
      let radius = Math.min(x, y) * 0.79;

      if (intro) {
        assembly = Math.min(1, elapsed / ASSEMBLY_MS);
        const percent = Math.floor(assembly * 100);
        if (percent !== lastPercent) {
          if (countRef.current) countRef.current.textContent = String(percent);
          if (fillRef.current) fillRef.current.style.scale = `${assembly} 1`;
          lastPercent = percent;
        }

        if (!handoffMotion && elapsed >= ASSEMBLY_MS + PAUSE_MS) {
          host.dataset.phase = "handoff";
          handoffMotion = animate(0, 1, {
            duration: HANDOFF_SECONDS,
            ease: [0.44, 0, 0.22, 1],
            onUpdate: (value) => { handoffProgress = value; },
          });
        }
        if (handoffProgress >= 1) {
          const skipWasFocused = document.activeElement === skipRef.current;
          finishIntro();
          if (skipWasFocused) {
            document.getElementById("lunar-home-title")?.focus({ preventScroll: true });
          }
        } else {
          const viewportX = canvas.clientWidth / 2;
          const viewportY = canvas.clientHeight / 2;
          const viewportRadius = Math.min(viewportX * 0.64, viewportY * 0.46, 208);
          const target = host.getBoundingClientRect();
          x = mix(viewportX, target.left + x, handoffProgress);
          y = mix(viewportY, target.top + y, handoffProgress);
          radius = mix(viewportRadius, radius, handoffProgress);
        }
      }

      const surfaceOpacity = !particlesOnly && !intro ? 1 : 0;
      renderer.draw({
        x,
        y,
        radius,
        assembly,
        surfaceOpacity,
        time: reduceMotion ? 0 : elapsed / 1000,
      });
      if (!host.matches("[data-rendered]") && (textureReady || intro)) host.dataset.rendered = "";
    };

    const tick = (now: number) => {
      frame = 0;
      render(now);
      schedule();
    };

    const schedule = () => {
      if (!disposed && !frame && !document.hidden && (intro || (visible && !reduceMotion))) {
        frame = requestAnimationFrame(tick);
      }
    };

    const redraw = () => {
      if (disposed) return;
      renderer.resize();
      render(performance.now());
      schedule();
    };

    const skipIntro = () => {
      finishIntro();
      render(performance.now());
      document.getElementById("lunar-home-title")?.focus({ preventScroll: true });
    };
    skipAction.current = skipIntro;

    const onKey = (event: KeyboardEvent) => {
      if (!intro) return;
      if (event.key === "Escape") skipIntro();
      if (event.key === "Tab") {
        event.preventDefault();
        skipRef.current?.focus();
      }
    };

    const onContextLoss = () => {
      disposed = true;
      cancelAnimationFrame(frame);
      finishIntro();
      delete host.dataset.rendered;
    };

    const sizeObserver = new ResizeObserver(redraw);
    sizeObserver.observe(host);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    visibilityObserver.observe(host);
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("resize", redraw);
    canvas.addEventListener("webglcontextlost", onContextLoss);

    redraw();
    void renderer.ready.then(() => {
      if (disposed) return;
      textureReady = true;
      render(performance.now());
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      handoffMotion?.stop();
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("resize", redraw);
      canvas.removeEventListener("webglcontextlost", onContextLoss);
      delete host.dataset.phase;
      delete host.dataset.rendered;
      skipAction.current = null;
      renderer.dispose();
    };
  }, [opening, particlesOnly, reduceMotion]);

  return (
    <div ref={hostRef} className={`particle-moon ${className}`.trim()}>
      <div className="moon-intro-scrim" aria-hidden="true" />
      <div
        className="particle-moon-art"
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : particlesOnly ? "A moon formed from copper-colored particles" : "A softly lit moon surrounded by particles"}
        aria-hidden={decorative || undefined}
      >
        <Moon size="fluid" className="moon-fallback" />
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
      {opening && (
        <div className="moon-intro-controls">
          <p className="moon-intro-title">Lunar Legacy</p>
          <div className="moon-intro-progress" aria-hidden="true">
            <span ref={countRef}>0</span>%
            <div className="moon-intro-track"><span ref={fillRef} /></div>
          </div>
          <button ref={skipRef} type="button" onClick={() => skipAction.current?.()}>
            Skip intro
          </button>
        </div>
      )}
    </div>
  );
}
