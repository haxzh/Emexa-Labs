import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Compass,
  Layers3,
  Lightbulb,
  MessageCircle,
  MessageSquareText,
  Search,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import { ContactForm } from "../components/contact-form";
import { SectionHeading } from "../components/section-heading";
import { TestimonialsSection } from "../components/testimonials-section";
import { projects, services } from "../data/site";

const reasons = [
  {
    title: "Expert development",
    description: "Development work shaped around the brief and the people using it.",
    icon: Lightbulb,
  },
  {
    title: "End-to-end solutions",
    description: "Websites, automation, chatbots and custom software in one conversation.",
    icon: Layers3,
  },
  {
    title: "Modern technology",
    description: "Choose the right tools for the job, not to follow a trend.",
    icon: ShieldCheck,
  },
  {
    title: "Business focused",
    description: "Start with the task your business needs to improve.",
    icon: Compass,
  },
];

const process = [
  ["Discover", "Understand your goals and requirements."],
  ["Plan", "Define the strategy, technology and roadmap."],
  ["Build", "Design and develop the solution."],
  ["Launch", "Test, optimize and deploy."],
  ["Support", "Continue improving the work together."],
];

export default function HomePage() {
  return (
    <>
      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Turning Ideas Into Digital Experiences.</h1>
            <p className="hero-description">
              We build intelligent websites, AI-powered solutions, and digital
              experiences that help businesses grow.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/contact">
                Get started <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
              <Link className="button button-secondary" href="/services">
                Explore our services
              </Link>
            </div>
            <div className="hero-services" aria-label="Core services">
              <span><Code2 aria-hidden="true" size={17} /> Websites</span>
              <span><Workflow aria-hidden="true" size={17} /> AI automation</span>
              <span><MessageCircle aria-hidden="true" size={17} /> Smart chatbots</span>
              <span><Layers3 aria-hidden="true" size={17} /> Custom software</span>
            </div>
          </div>
          <figure className="hero-art" data-slot="hero" data-alt="Abstract orbital artwork in Emexa Labs plum and magenta tones">
            <Image
              src="/images/emexa-orbit.webp"
              alt=""
              width={1224}
              height={630}
              priority
              sizes="(max-width: 960px) 100vw, 54vw"
              className="hero-art-image"
            />
            <figcaption className="hero-art-caption">Ideas, set in motion.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container about-grid">
          <h2 className="about-statement">
            Technology that moves business forward.
          </h2>
          <div className="about-copy">
            <p>
              Emexa Labs builds smart, scalable digital solutions. We bring
              together websites, AI and software to help businesses work
              smarter and build a stronger digital presence.
            </p>
            <div className="principles">
              <article className="principle">
                <h3>Our mission</h3>
                <p>Make useful technology more accessible to businesses.</p>
              </article>
              <article className="principle">
                <h3>Our vision</h3>
                <p>Build a more capable digital world, one solution at a time.</p>
              </article>
              <article className="principle">
                <h3>Our values</h3>
                <p>Innovation, quality, clear communication and long-term value.</p>
              </article>
            </div>
            <Link className="text-link" href="/about">
              Meet Emexa Labs <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <SectionHeading
            title="Solutions built for the future."
            description="Digital services for the work your business wants to do next."
          />
          <div className="service-grid">
            {services.map(({ id, title, summary, icon: Icon }) => (
              <article className="service-card" key={id}>
                <div className="service-title-row">
                  <h3>{title}</h3>
                  <Icon className="service-icon" aria-hidden="true" size={26} strokeWidth={1.7} />
                </div>
                <p>{summary}</p>
                <Link className="text-link" href={`/services#${id}`}>
                  Learn more <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="container">
          <SectionHeading
            title="Turning ideas into reality."
            description="A look at digital projects named in the Emexa Labs brief."
          />
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="project-type">{project.category}</span>
              </article>
            ))}
          </div>
          <p className="project-note">
            Project screenshots and case-study details can be added when approved
            assets are available.
          </p>
          <Link className="text-link" href="/projects">
            Explore the project index <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container feature-layout">
          <h2 className="feature-lead">More than a service provider.</h2>
          <div className="feature-list">
            {reasons.map(({ title, description, icon: Icon }) => (
              <article className="feature-item" key={title}>
                <Icon aria-hidden="true" size={23} strokeWidth={1.7} />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="container">
          <SectionHeading
            title="A clear path from idea to launch."
            description="A collaborative process keeps the work grounded in your goals."
          />
          <ol className="process-list">
            {process.map(([title, description]) => (
              <li className="process-step" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container">
          <div className="contact-panel">
            <div className="contact-copy">
              <h2>Let’s build something great together.</h2>
              <p>
                Share what you are planning. We can help shape the next step.
              </p>
              <ul className="contact-detail-list">
                <li><MessageSquareText aria-hidden="true" size={20} /><span>Websites, AI and custom software</span></li>
                <li><Bot aria-hidden="true" size={20} /><span>Automation built around real workflows</span></li>
                <li><Smartphone aria-hidden="true" size={20} /><span>Digital experiences for people and teams</span></li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
      <TestimonialsSection />
    </>
  );
}