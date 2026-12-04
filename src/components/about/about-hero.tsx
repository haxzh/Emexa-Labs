import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function AboutHero() {
  return (
    <section className="about-hero">
      <div className="container about-hero-grid">
        <div className="about-hero-copy">
          <p className="about-pill">About Emexa Labs</p>
          <h1>
            <span>Building Digital</span>
            <span>Solutions for a</span>
            <span className="about-highlight">Smarter Tomorrow.</span>
          </h1>
          <p className="about-hero-description">
            We build digital experiences, automate workflows and help brands
            grow.
          </p>
          <div className="about-hero-actions">
            <Link className="button" href="/services">
              Our Services
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
            <Link className="button button-secondary" href="/contact">
              Get in Touch
            </Link>
          </div>
        </div>
        <figure className="about-hero-visual">
          <Image
            src="/images/about/hero-monolith.webp"
            alt="The Emexa Labs emblem glowing above an illuminated landscape."
            width={1176}
            height={786}
            priority
            sizes="(max-width: 48rem) 100vw, 52vw"
          />
        </figure>
      </div>
    </section>
  );
}
