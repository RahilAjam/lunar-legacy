import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import ParticleMoon from "@/components/ParticleMoon";
import PhotoFrame from "@/components/PhotoFrame";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import {
  privateProjects,
  projects,
  publicProjects,
} from "@/data/projects";

const featured = [
  {
    id: "moonledger-app",
    index: "01",
    image: "/images/screenshot-moonledger-updated.png",
    alt: "Screenshot of the moonledger-app expense tracker",
    source: "Live site",
    live: true,
  },
  {
    id: "clinic-demo",
    index: "02",
    image: "/images/screenshot-clinic.png",
    alt: "Screenshot of the clinic-demo website",
    source: "Live site",
    live: true,
  },
  {
    id: "gym-demo",
    index: "03",
    image: "/images/screenshot-gym.png",
    alt: "Screenshot of the gym-demo website",
    source: "Live site",
    live: true,
  },
  {
    id: "image-upscaler-model-1",
    index: "04",
    image: "/images/image-upscaler-generated.png",
    alt: "Generated visual representing the Image-Upscaler-Model-1 project",
    source: "GitHub",
    live: false,
  },
];

export default function Home() {
  const featuredProjects = featured.map((item) => {
    const project = projects.find((project) => project.id === item.id)!;
    return {
      ...item,
      project,
      url: item.live ? project.liveUrl ?? project.href! : project.href!,
    };
  });

  return (
    <main id="main">
      <section className="hero">
        <div className="atmosphere" aria-hidden="true" />

        <div className="wrap hero-inner">
          <Reveal className="hero-copy">
            <p className="label">AI · Software · Experiments</p>
            <h1 className="display mt-8">
              Lunar
              <br />
              Legacy
            </h1>
            <p className="lede mt-8 max-w-xl">
              A growing collection of AI projects, software tools, and
              experiments by Rahil Ajam.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Button asChild size="lg">
                <Link href="/projects">Explore the archive</Link>
              </Button>
              <Link href="/about" className="link-arrow">
                About the work <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <p className="mono mt-10 text-muted">
              {projects.length} repositories · {publicProjects.length} public ·{" "}
              {privateProjects.length} private
            </p>
          </Reveal>

          <Reveal className="moon-hero" delay={0.12} y={32}>
            <span className="moon-orbit-dot" aria-hidden="true" />
            <ParticleMoon decorative={false} className="moon-display" />
          </Reveal>
        </div>

        <div className="hero-foot" data-enter="foot">
          <div className="wrap flex items-center justify-between gap-6 py-5">
            <p className="label shrink-0">Archive signal</p>
            <div className="marquee min-w-0 flex-1 border-0 py-0" aria-hidden="true">
              <div className="marquee-track">
                {[...featuredProjects, ...featuredProjects].map((item, index) => (
                  <span key={`${item.id}-${index}`}>
                    {item.project.name}
                    <span className="ml-10 text-accent">/</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rule section" aria-labelledby="selected-work">
        <div className="wrap">
          <Reveal>
            <p className="label">01 / Selected work</p>
            <h2 id="selected-work" className="section-title mt-6">
              From the repository.
            </h2>
            <p className="lede mt-5 max-w-2xl">
              Four projects, from live demos to the image upscaler. All{" "}
              {projects.length} repositories are listed in the index.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {featuredProjects.map(
              ({ id, index, image, alt, source, live, project, url }, i) => (
                <Reveal key={id} delay={i * 0.08}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} — ${source} (opens in a new tab)`}
                    className="card block h-full p-6 md:p-8"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="label">{index} / {source}</p>
                      <span className="tag">{project.language ?? "Repository"}</span>
                    </div>
                    <h3 className="card-title mt-8 break-words">{project.name}</h3>
                    <p className="lede mt-4 min-h-[3.5rem] text-sm">
                      {project.description}
                    </p>
                    <PhotoFrame
                      src={image}
                      alt={alt}
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="project-media mt-8"
                      priority
                    />
                    <div className="mt-6 flex flex-wrap items-center gap-6">
                      <span className="link-arrow">
                        {live ? "Visit live site" : "View on GitHub"}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </Reveal>
              )
            )}
          </div>

          <Reveal className="mt-14">
            <Button asChild variant="outline" size="lg">
              <Link href="/projects">See all {projects.length} repositories</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
