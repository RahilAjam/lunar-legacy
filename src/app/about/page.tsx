import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import ParticleMoon from "@/components/ParticleMoon";
import PhotoFrame from "@/components/PhotoFrame";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";

const focusAreas = [
  { label: "01 / Focus", title: "AI", description: "Machine Learning & Intelligent Systems" },
  { label: "02 / Focus", title: "Software", description: "Applications, Tools & Automation" },
  { label: "03 / Focus", title: "Innovation", description: "Future Projects & Research" },
] as const;

export default function About() {
  return (
    <main id="main">
      <section className="hero">
        <div className="atmosphere" aria-hidden="true" />
        <div className="wrap hero-inner">
          <Reveal className="hero-copy">
            <Link href="/" className="link-arrow">
              <ArrowLeft size={14} aria-hidden="true" /> Back home
            </Link>
            <p className="label mt-12">Lunar Legacy / About</p>
            <h1 className="display-sm mt-6">About</h1>
            <p className="lede mt-8 max-w-xl">
              A personal portfolio for AI projects, software tools, and
              experiments.
            </p>
            <div className="mono mt-10 text-muted">Rahil Ajam · GitHub / LinkedIn</div>
          </Reveal>
          <Reveal className="moon-hero" delay={0.12} y={32}>
            <ParticleMoon decorative={false} className="moon-display" />
          </Reveal>
        </div>
        <div className="hero-foot">
          <div className="wrap flex items-center justify-between gap-6 py-5">
            <p className="label">Lunar Legacy</p>
            <p className="mono text-muted">AI · Software · Innovation</p>
          </div>
        </div>
      </section>

      <section className="rule section" aria-labelledby="about-lunar-legacy">
        <div className="wrap grid gap-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-20">
          <Reveal>
            <p className="label">01 / Studio note</p>
            <h2 id="about-lunar-legacy" className="section-title mt-6">
              Lunar Legacy
            </h2>
            <div className="lede mt-10 space-y-6">
              <p>
                Lunar Legacy is a personal technology portfolio created to
                showcase AI projects, software tools, experiments, and future
                innovations.
              </p>
              <p>
                The goal is simple: build meaningful technology, learn
                continuously, and create solutions that solve real-world
                problems.
              </p>
              <p>
                What started as a collection of individual projects will grow
                into a unified platform featuring artificial intelligence,
                machine learning, automation, computer vision, and software
                development projects.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-4">
            {focusAreas.map((area) => (
              <article key={area.title} className="card p-6">
                <p className="label">{area.label}</p>
                <h3 className="card-title mt-5">{area.title}</h3>
                <p className="lede mt-2 text-sm">{area.description}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="rule" aria-label="Perspective">
        <PhotoFrame
          src="/images/about-earth.jpg"
          alt="Earth seen from orbit"
          sizes="100vw"
          priority={false}
          className="about-banner"
        />
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-8">
          <p className="label">Perspective / Earth from orbit</p>
          <p className="mono text-muted">Photograph via Unsplash</p>
        </div>
      </section>

      <section className="rule section" aria-labelledby="elsewhere">
        <div className="wrap">
          <Reveal>
            <p className="label">02 / Elsewhere</p>
            <h2 id="elsewhere" className="section-title mt-6">
              Find the work.
            </h2>
            <div className="mt-10 flex flex-wrap gap-6">
              <Button asChild variant="outline" size="lg">
                <a
                  href="https://github.com/RahilAjam"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in a new tab)"
                >
                  GitHub <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href="https://www.linkedin.com/in/molla-rahil-ajam-964661369/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                >
                  LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg">
                <Link href="/projects">All repositories</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
