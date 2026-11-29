"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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
  const reduceMotion = usePrefersReducedMotion();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-void/80 backdrop-blur-md">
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
          type="button"
          variant="outline"
          size="icon"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className="md:hidden"
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            animate={reduceMotion ? undefined : { height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="overflow-hidden border-t border-hairline bg-void md:hidden"
          >
            <div className="wrap flex flex-col py-4">
              {[...siteLinks, ...socialLinks].map((link) => {
                const external = "target" in link;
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
