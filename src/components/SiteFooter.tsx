import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Moon from "@/components/Moon";
import { Button } from "@/components/ui/button";
import {
  privateProjects,
  projects,
  publicProjects,
} from "@/data/projects";

export default function SiteFooter() {
  return (
    <footer className="rule mt-auto">
      <div className="wrap">
        <div className="grid gap-10 border-b border-hairline py-20 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <p className="label">Lunar Legacy / Index</p>
            <h2 className="display-sm mt-6 max-w-3xl">Explore the archive.</h2>
          </div>
          <Button asChild size="lg">
            <Link href="/projects">All repositories</Link>
          </Button>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Lunar Legacy — home">
              <Moon size={28} />
              <span className="font-display text-[0.75rem] tracking-[0.2em] text-ink">
                LUNAR LEGACY
              </span>
            </Link>
            <p className="lede mt-5 max-w-xs text-sm">
              AI projects, software tools, and experiments by Rahil Ajam.
            </p>
          </div>

          <nav aria-label="Site">
            <p className="label">Site</p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link href="/" className="text-link">Home</Link>
              </li>
              <li>
                <Link href="/projects" className="text-link">Work</Link>
              </li>
              <li>
                <Link href="/about" className="text-link">About</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Elsewhere">
            <p className="label">Elsewhere</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="https://github.com/RahilAjam"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in a new tab)"
                  className="text-link"
                >
                  GitHub <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/molla-rahil-ajam-964661369/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                  className="text-link"
                >
                  LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="label">Index</p>
            <p className="mono mt-5 text-body">{projects.length} repositories</p>
            <p className="mono mt-1 text-body">
              {publicProjects.length} public · {privateProjects.length} private
            </p>
            <p className="mono mt-5 text-muted">Photography: Unsplash</p>
            <p className="mono mt-5 text-muted">© Rahil Ajam</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
