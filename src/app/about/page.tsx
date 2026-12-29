import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import ParticleMoon from "@/components/ParticleMoon";
import PhotoFrame from "@/components/PhotoFrame";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";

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
            <h1 className="display-sm mt-12">About</h1>
            <p className="lede mt-8 max-w-xl">
              I’m Rahil Ajam. Lunar Legacy is where I keep the software
              projects and websites I’ve built.
            </p>
          </Reveal>
          <Reveal className="moon-hero" delay={0.12} y={32}>
            <ParticleMoon decorative={false} className="moon-display" />
          </Reveal>
        </div>
      </section>

      <section className="rule section" aria-labelledby="about-lunar-legacy">
        <div className="wrap">
          <Reveal className="max-w-2xl">
            <h2 id="about-lunar-legacy" className="section-title">What I’ve built</h2>
            <div className="lede mt-8 space-y-5">
              <p>
                I built Moonledger to keep track of spending across UPI, cash,
                and cards. I’ve also built an image upscaler using Flask and
                OpenCV.
              </p>
              <p>
                I run Aether Web Studio, where I build and share website demos
                for businesses such as salons, dental practices, and clinics.
              </p>
              <a
                href="https://aetherwebstudio.pages.dev/#work"
                className="link-arrow"
                target="_blank"
                rel="noopener noreferrer"
              >
                Browse the Aether gallery <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="rule" aria-label="Earth from orbit">
        <PhotoFrame
          src="/images/about-earth.jpg"
          alt="Earth seen from orbit"
          sizes="100vw"
          priority={false}
          className="about-banner"
        />
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-8">
          <p className="label">Earth from orbit</p>
          <p className="mono text-muted">Photograph via Unsplash</p>
        </div>
      </section>

      <section className="rule section" aria-labelledby="elsewhere">
        <div className="wrap">
          <Reveal>
            <h2 id="elsewhere" className="section-title">
              GitHub and LinkedIn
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
