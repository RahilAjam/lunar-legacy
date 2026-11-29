import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";

import ParticleMoon from "@/components/ParticleMoon";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { privateProjects, projects, publicProjects } from "@/data/projects";
import type { Project } from "@/data/projects";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={Math.min(index, 6) * 0.04}>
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
    </Reveal>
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
            <p className="label mt-12">Projects / Index</p>
            <h1 className="display-sm mt-6">Archive</h1>
            <p className="lede mt-8 max-w-xl">
              All {projects.length} repositories — {publicProjects.length}{" "}
              public and {privateProjects.length} private.
            </p>
            <div className="mono mt-10 flex flex-wrap gap-x-6 gap-y-2 text-muted">
              <span>GitHub: RahilAjam</span>
              <span>Updated from the public profile</span>
            </div>
          </Reveal>
          <Reveal className="moon-hero" delay={0.12} y={32}>
            <ParticleMoon decorative={false} className="moon-display" />
          </Reveal>
        </div>
        <div className="hero-foot">
          <div className="wrap flex items-center justify-between gap-6 py-5">
            <p className="label">Index / {String(projects.length).padStart(2, "0")}</p>
            <p className="mono text-muted">Public first, private last</p>
          </div>
        </div>
      </section>

      <section className="rule section" aria-labelledby="public-repositories">
        <div className="wrap">
          <Reveal>
            <p className="label">01 / Public</p>
            <h2 id="public-repositories" className="section-title mt-6">
              {publicProjects.length} repositories
            </h2>
          </Reveal>
          <div className="mt-12">
            {publicProjects.map((project, index) => (
              <ProjectRow key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="rule section" aria-labelledby="private-repositories">
        <div className="wrap">
          <Reveal>
            <p className="label">02 / Private</p>
            <h2 id="private-repositories" className="section-title mt-6">
              {privateProjects.length} repositories
            </h2>
            <p className="lede mt-5 max-w-2xl">
              Two repositories are private. Their contents are not exposed on
              the public profile.
            </p>
          </Reveal>
          <div className="mt-12">
            {privateProjects.map((project, index) => (
              <ProjectRow
                key={project.id}
                project={project}
                index={publicProjects.length + index}
              />
            ))}
          </div>
          <Reveal className="mt-14">
            <Button asChild variant="outline" size="lg">
              <Link href="/about">About Lunar Legacy</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
