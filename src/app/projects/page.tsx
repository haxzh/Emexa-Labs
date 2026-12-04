import type { Metadata } from "next";
import { ArrowUpRight, Dumbbell, Utensils } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "../../components/section-heading";
import { projects } from "../../data/site";
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata: Metadata = createPageMetadata(
  "Projects",
  "Explore Emexa Labs work, including restaurant and fitness website concepts.",
  "/projects",
);

const demoSites = [
  {
    title: "Restaurant Website",
    category: "Restaurant concept",
    description: "A responsive menu and table-request experience.",
    href: "/projects/restaurant",
    preview: "Menu · Reservations",
    icon: Utensils,
    theme: "restaurant",
  },
  {
    title: "Gym Website",
    category: "Fitness & Gym concept",
    description: "A bold, mobile-friendly concept for training and membership options.",
    href: "/projects/gym",
    preview: "Training · Memberships",
    icon: Dumbbell,
    theme: "gym",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <h1>Work and website concepts.</h1>
          </div>
          <p>
            Explore selected projects and open the restaurant or gym website
            concepts.
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <SectionHeading
            title="Open a website concept."
            description="Each preview opens a responsive demo website."
          />
          <div className="project-demo-grid">
            {demoSites.map(({ title, category, description, href, preview, icon: Icon, theme }) => (
              <Link
                className={`project-demo-card project-demo-card-${theme}`}
                href={href}
                key={href}
              >
                <span className={`project-demo-preview project-demo-preview-${theme}`} aria-hidden="true">
                  <span className="project-demo-art-shape project-demo-art-shape-one" />
                  <span className="project-demo-art-shape project-demo-art-shape-two" />
                  <Icon aria-hidden="true" size={42} strokeWidth={1.4} />
                  <strong>{title}</strong>
                  <span>{preview}</span>
                </span>
                <span className="project-demo-info">
                  <span>
                    <span className="project-demo-category">{category}</span>
                    <strong>{title}</strong>
                    <span className="project-demo-description">{description}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" size={20} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <SectionHeading
            title="Other selected projects."
            description="More projects named in the Emexa Labs brief."
          />
          <div className="project-index">
            {projects.map((project) => (
              <article className="project-index-item" key={project.name}>
                <div>
                  <h2>{project.name}</h2>
                  <p className="project-type">{project.category}</p>
                </div>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
          <p className="project-note">
            Detailed case studies, client names, outcomes and product screenshots
            will be added when approved materials are available.
          </p>
        </div>
      </section>

      <section className="section services-section">
        <div className="container feature-layout">
          <h2 className="feature-lead">Have a problem worth solving?</h2>
          <div>
            <p className="lead">
              Tell us what you want to make possible, and we’ll start with the
              details.
            </p>
            <Link className="text-link" href="/contact">
              Start a conversation <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
