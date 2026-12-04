import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  MessageCircle,
  Rocket,
  Search,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { services } from "../../data/site";
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata: Metadata = createPageMetadata(
  "Services",
  "Explore website development, AI automation, chatbots, custom software and SEO services.",
  "/services",
);

const serviceArtwork: Record<string, string> = {
  "website-development": "/images/services/website.webp",
  "ai-automation": "/images/services/ai-automation.webp",
  "ai-chatbots": "/images/services/chatbot.webp",
  "whatsapp-automation": "/images/services/whatsapp.webp",
  "custom-software": "/images/services/custom-software.webp",
  "seo-digital-growth": "/images/services/seo-growth.webp",
};

const metrics = [
  { value: "50+", label: "Projects Delivered", icon: Code2 },
  { value: "30+", label: "Happy Clients", icon: UsersRound },
  { value: "98%", label: "Client Satisfaction", icon: Sparkles },
  { value: "3+", label: "Years Experience", icon: Check },
];

const processSteps = [
  {
    title: "Discover",
    description: "We listen, ask questions and understand your goals.",
    icon: Compass,
  },
  {
    title: "Plan",
    description: "We shape the right approach for your business.",
    icon: Sparkles,
  },
  {
    title: "Build",
    description: "We create, test and refine your solution.",
    icon: Code2,
  },
  {
    title: "Launch",
    description: "We prepare your project for the real world.",
    icon: Rocket,
  },
  {
    title: "Support",
    description: "We stay available as your needs evolve.",
    icon: MessageCircle,
  },
];

const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "AI / ML",
  "MongoDB",
  "PostgreSQL",
  "Docker",
  "AWS",
  "More",
];

export default function ServicesPage() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="container services-hero-grid">
          <div className="services-hero-copy">
            <h1>
              <span>Digital Solutions</span>
              <span>That Drive Real</span>
              <span>Business Growth.</span>
            </h1>
            <p>
              We build websites and automation that move your business forward.
            </p>
            <div className="services-hero-actions">
              <Link className="button" href="/contact">
                Get a Free Consultation
                <ArrowUpRight aria-hidden="true" size={17} />
              </Link>
              <Link className="button button-secondary" href="/projects">
                View Our Work
              </Link>
            </div>
          </div>
          <figure className="services-hero-visual">
            <Image
              src="/images/services/hero-laptop.webp"
              alt="Emexa Labs digital experience displayed on a laptop"
              width={1275}
              height={726}
              priority
              sizes="(max-width: 48rem) 100vw, 56vw"
            />
          </figure>
        </div>
      </section>

      <section className="services-metrics" aria-label="Company highlights">
        <div className="container services-metrics-grid">
          {metrics.map(({ value, label, icon: Icon }) => (
            <div className="services-metric" key={label}>
              <Icon aria-hidden="true" size={21} strokeWidth={1.8} />
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="services-offerings section" id="core-services">
        <div className="container">
          <div className="services-section-heading">
            <h2>Our Core Services</h2>
            <p>
              Websites, automation and custom software built for your workflows.
            </p>
          </div>
          <div className="services-showcase">
            {services.map(({ id, title, summary, icon: Icon }) => (
              <article className="services-showcase-card" id={id} key={id}>
                <div className="services-showcase-copy">
                  <Icon
                    className="services-showcase-icon"
                    aria-hidden="true"
                    size={22}
                    strokeWidth={1.8}
                  />
                  <h3>{title}</h3>
                  <p>{summary}</p>
                  <Link className="services-card-link" href="/contact">
                    Learn more
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </Link>
                </div>
                <Image
                  className="services-showcase-art"
                  src={serviceArtwork[id]}
                  alt=""
                  width={300}
                  height={330}
                  sizes="(max-width: 40rem) 42vw, 16vw"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-process section">
        <div className="container">
          <div className="services-section-heading">
            <h2>A Simple &amp; Transparent Process</h2>
            <p>
              From the first conversation to launch, we keep the work clear and
              collaborative.
            </p>
          </div>
          <ol className="services-process-steps">
            {processSteps.map(({ title, description, icon: Icon }) => (
              <li className="services-process-step" key={title}>
                <span className="services-process-icon">
                  <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="services-technology section">
        <div className="container">
          <div className="services-section-heading">
            <h2>Technologies We Use</h2>
            <p>
              Modern tools help us make solutions that fit your needs.
            </p>
          </div>
          <ul className="services-technology-list" aria-label="Technologies">
            {technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="services-closing section">
        <div className="container">
          <div className="services-closing-panel">
            <span className="services-closing-icon">
              <Rocket aria-hidden="true" size={28} strokeWidth={1.7} />
            </span>
            <div className="services-closing-copy">
              <h2>Let&apos;s Build Something Great Together</h2>
              <p>
                Have a project in mind? Tell us what you&apos;re working
                towards.
              </p>
            </div>
            <Link className="button" href="/contact">
              Start a Project
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
