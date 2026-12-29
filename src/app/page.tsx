import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import ArchiveLink from "@/components/ArchiveLink";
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
    title: "Moonledger",
    image: "/images/screenshot-moonledger-updated.png",
    alt: "Moonledger expense tracker dashboard",
  },
  {
    id: "aether-web-studio",
    title: "Aether Web Studio",
    description: "My web design studio. Browse the websites I’ve put together for salons and other small businesses.",
    url: "https://aetherwebstudio.pages.dev/#work",
    action: "Browse the website gallery",
    image: "/images/screenshot-aether-studio.webp",
    alt: "Aether Web Studio homepage",
  },
  {
    id: "clinic-demo",
    title: "Clinic Demo",
    image: "/images/screenshot-clinic.png",
    alt: "Clinic website homepage",
  },
  {
    id: "vogue-smiles-melbourne-demo",
    title: "Vogue Smiles Melbourne",
    image: "/images/screenshot-vogue-smiles.webp",
    alt: "Vogue Smiles Melbourne dental website homepage",
  },
  {
    id: "gym-demo",
    title: "Gym Demo",
    image: "/images/screenshot-gym.png",
    alt: "Gym website homepage",
  },
  {
    id: "image-upscaler-model-1",
    title: "Image Upscaler",
    image: null,
    alt: "",
  },
];

export default function Home() {
  const featuredProjects = featured.flatMap((item) => {
    const project = publicProjects.find((entry) => entry.id === item.id);
    const liveUrl = item.url ?? project?.liveUrl;
    const url = liveUrl ?? project?.href;
    if (!url) return [];

    return [{
      ...item,
      url,
      description: item.description ?? project?.description,
      language: project?.language,
      source: liveUrl ? "Live site" : "GitHub",
      action: item.action ?? (liveUrl ? "Visit live site" : "View on GitHub"),
    }];
  });

  return (
    <main id="main">
      <section className="hero hero-home">
        <div className="atmosphere" aria-hidden="true" />

        <div className="wrap hero-inner">
          <Reveal className="hero-copy">
            <h1 id="lunar-home-title" tabIndex={-1} className="display">
              Lunar
              <br />
              Legacy
            </h1>
            <p className="lede mt-8 max-w-xl">
              I’m Rahil Ajam. These are the websites and apps I’ve built.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <ArchiveLink />
              <Link href="/about" className="link-arrow">
                About the work <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <p className="mono mt-10 text-muted">
              {projects.length} repositories · {publicProjects.length} public ·{" "}
              {privateProjects.length} private
            </p>
          </Reveal>

          <div className="moon-hero">
            <ParticleMoon decorative={false} opening particlesOnly />
          </div>
        </div>
      </section>

      <section className="rule section" aria-labelledby="selected-work">
        <div className="wrap">
          <Reveal>
            <h2 id="selected-work" className="section-title">
              Featured projects
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {featuredProjects.map(
              ({ id, title, image, alt, source, action, language, description, url }, i) => (
                <Reveal key={id} delay={i * 0.08}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${title} — ${source} (opens in a new tab)`}
                    className="card block h-full p-6 md:p-8"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="label">{source}</p>
                      {language && <span className="tag">{language}</span>}
                    </div>
                    <h3 className="card-title mt-8 break-words">{title}</h3>
                    <p className="lede mt-4 min-h-[3.5rem] text-sm">
                      {description}
                    </p>
                    {image ? (
                      <PhotoFrame
                        src={image}
                        alt={alt}
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="project-media mt-8"
                        priority={false}
                      />
                    ) : (
                      <div className="photo-frame project-media mt-8 grid place-content-center gap-2 text-center">
                        <p className="display-sm">2×</p>
                        <p className="mono text-body">Image enlargement with FSRCNN</p>
                      </div>
                    )}
                    <div className="mt-6 flex flex-wrap items-center gap-6">
                      <span className="link-arrow">
                        {action}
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
