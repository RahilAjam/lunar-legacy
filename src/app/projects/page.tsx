import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";

import ArchiveFilters from "@/components/ArchiveFilters";
import ParticleMoon from "@/components/ParticleMoon";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { privateProjects, publicProjects } from "@/data/projects";
import type { Project } from "@/data/projects";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <article id={project.id} className="project-row scroll-mt-24">
      <p className="mono pt-1 text-muted">{String(index + 1).padStart(2, "0")}</p>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="card-title break-words">{project.name}</h3>
          {project.fork && <span className="tag">Fork</span>}
          {project.private && (
            <span className="tag tag-private inline-flex items-center gap-1">
              <Lock size={10} aria-hidden="true" /> Private
            </span>
          )}
        </div>
        <p className="lede mt-3 max-w-2xl text-sm">
          {project.description ?? "Repository on GitHub"}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          {project.language && <span className="mono text-muted">{project.language}</span>}
          {project.href ? (
            <>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} on GitHub (opens in a new tab)`}
                className="link-arrow"
              >
                Repository <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} live site (opens in a new tab)`}
                  className="link-arrow"
                >
                  Live site <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
            </>
          ) : (
            <span className="mono text-muted">Not publicly accessible</span>
          )}
        </div>
      </div>

      <div className="hidden pt-1 md:block">
        <span className="tag">{project.private ? "Locked" : "Public"}</span>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <main id="main">
      <section className="hero">
        <div className="atmosphere" aria-hidden="true" />
        <div className="wrap hero-inner">
          <Reveal className="hero-copy">
            <Link href="/" className="link-arrow">
              <ArrowLeft size={14} aria-hidden="true" /> Back home
            </Link>
            <h1 className="display-sm mt-12">Archive</h1>
            <p className="lede mt-8 max-w-xl">
              Source code and demos for {publicProjects.length} public GitHub projects.
            </p>
            <a
              href="#repositories"
              className="link-arrow mt-10"
            >
              Browse repositories
            </a>
          </Reveal>
          <Reveal className="moon-hero" delay={0.12} y={32}>
            <ParticleMoon decorative={false} className="moon-display" />
          </Reveal>
        </div>
      </section>
      <section id="repositories" className="rule section" aria-labelledby="repository-list-title">
        <div className="wrap">
          <h2 id="repository-list-title" className="section-title">Repositories</h2>
          <div className="mt-8">
            <ArchiveFilters entries={[...publicProjects, ...privateProjects].map((project, index) => ({
              id: project.id,
              text: [project.name, project.description, project.language].join(" ").toLowerCase(),
              private: Boolean(project.private),
              row: <ProjectRow project={project} index={index} />,
            }))} />
          </div>
          <div className="mt-14">
            <Button asChild variant="outline" size="lg">
              <Link href="/about">About Lunar Legacy</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
