"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

import Moon from "@/components/Moon";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const siteLinks = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
];

const socialLinks = [
  { href: "https://github.com/RahilAjam", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/molla-rahil-ajam-964661369/",
    label: "LinkedIn",
  },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!open) return;

    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };

    const onOutsidePress = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onEscape);
    document.addEventListener("pointerdown", onOutsidePress);
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.removeEventListener("pointerdown", onOutsidePress);
    };
  }, [open]);

  return (
    <header ref={header} className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-void/80 backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Lunar Legacy — home"
        >
          <Moon size={32} className="moon-header" />
          <span className="hidden font-display text-[0.8125rem] font-medium tracking-[0.2em] text-ink sm:inline">
            LUNAR LEGACY
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {siteLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="text-link"
            >
              {link.label}
            </Link>
          ))}
          {socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} (opens in a new tab)`}
              className="text-link"
            >
              {link.label}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <Button asChild size="sm" className="hidden md:inline-flex">
          <Link href="/projects">Index</Link>
        </Button>

        <Button
          ref={menuButton}
          type="button"
          variant="outline"
          size="icon"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className="mobile-menu-toggle md:hidden"
        >
          <motion.span
            key={open ? "close" : "menu"}
            initial={reduceMotion ? false : { scaleX: 0.75, scaleY: 1.15, opacity: 0 }}
            animate={{ scaleX: 1, scaleY: 1, opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </motion.span>
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={reduceMotion ? false : { scale: 0.94, y: -8, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { scale: 0.96, y: -5, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
            className="mobile-menu-panel md:hidden"
          >
            <div className="flex flex-col p-4">
              {[...siteLinks, ...socialLinks].map((link) => {
                const external = link.href.startsWith("https://");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-current={
                      !external && pathname === link.href ? "page" : undefined
                    }
                    className="flex min-h-12 items-center justify-between border-b border-hairline-soft py-3 font-display text-lg text-ink"
                  >
                    {link.label}
                    <ArrowUpRight size={14} aria-hidden="true" className="text-muted" />
                  </Link>
                );
              })}
              <Button asChild className="mt-5 w-full">
                <Link href="/projects" onClick={() => setOpen(false)}>
                  Explore the archive
                </Link>
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
