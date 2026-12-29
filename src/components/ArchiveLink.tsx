"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";

import { Button } from "@/components/ui/button";

export default function ArchiveLink() {
  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const link = event.currentTarget;
    const rect = link.getBoundingClientRect();
    link.style.setProperty("--pull-x", `${(event.clientX - rect.left - rect.width / 2) * 0.10}px`);
    link.style.setProperty("--pull-y", `${(event.clientY - rect.top - rect.height / 2) * 0.18}px`);
  };

  return (
    <Button asChild size="lg" className="archive-link">
      <Link href="/projects" onPointerMove={move} onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--pull-x");
        event.currentTarget.style.removeProperty("--pull-y");
      }}>
        Explore the archive <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </Button>
  );
}
