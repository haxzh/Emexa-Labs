import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Dumbbell,
  HeartPulse,
  UsersRound,
  Zap,
} from "lucide-react";
import { DemoInquiryForm } from "../../../components/demos/demo-inquiry-form";
import { createPageMetadata } from "../../../lib/site-metadata";

export const metadata: Metadata = createPageMetadata(
  "Gym Website Concept",
  "A responsive fitness and gym website concept by Emexa Labs.",
  "/projects/gym",
);

const trainingOptions = [
  {
    title: "Strength training",
    description: "A focused space for building a consistent strength routine.",
    icon: Dumbbell,
  },
  {
    title: "Group sessions",
    description: "A clear overview for coached classes and shared training.",
    icon: UsersRound,
  },
  {
    title: "Personal coaching",
    description: "A direct path to learn about one-to-one coaching.",
    icon: HeartPulse,
  },
];

export default function GymDemoPage() {
  return (
    <div className="demo-site gym-demo">
      <header className="demo-header">
        <div className="demo-container demo-header-inner">
          <Link className="demo-back-link" href="/projects">
            <ArrowLeft aria-hidden="true" size={16} />
            Emexa Labs / Work
          </Link>
          <Link className="demo-wordmark" href="#gym-top">
            TRAIN <span>CLUB</span>
          </Link>
          <nav className="demo-nav" aria-label="Gym concept navigation">
            <a href="#training">Training</a>
            <a href="#membership">Membership</a>
            <a href="#join">Get started</a>
          </nav>
          <a className="demo-button demo-header-button" href="#join">
            Explore membership <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </header>

      <div className="demo-container">
        <section className="gym-hero" id="gym-top">
          <div className="gym-hero-copy">
            <span className="demo-kicker">Fitness website concept</span>
            <h1>Train with purpose. Move with confidence.</h1>
            <p>
              A high-energy gym website concept for introducing training
              options and helping visitors take their next step.
            </p>
            <div className="demo-actions">
              <a className="demo-button" href="#training">
                Explore training <ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <a className="demo-secondary-link" href="#membership">See membership</a>
            </div>
            <p className="demo-concept-note">
              Sample concept · Gym details are placeholders
            </p>
          </div>
          <div className="gym-hero-art" aria-hidden="true">
            <span className="gym-art-ring gym-art-ring-one" />
            <span className="gym-art-ring gym-art-ring-two" />
            <span className="gym-art-icon"><Dumbbell size={82} strokeWidth={1.3} /></span>
            <span className="gym-art-label">Strength · Focus · Motion</span>
            <Zap className="gym-art-bolt" size={28} />
          </div>
        </section>

        <section className="demo-section gym-training" id="training">
          <div className="demo-section-heading">
            <span className="demo-kicker">Training options</span>
            <h2>Find the way you like to move.</h2>
            <p>
              Sample program cards show how a gym can explain its training
              formats and guide new members.
            </p>
          </div>
          <div className="gym-training-grid">
            {trainingOptions.map(({ title, description, icon: Icon }, index) => (
              <article className="gym-training-card" key={title}>
                <span className={`gym-training-art gym-training-art-${index + 1}`}>
                  <Icon aria-hidden="true" size={30} strokeWidth={1.5} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <a href="#membership">
                  See options <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="demo-section gym-membership" id="membership">
          <div className="demo-section-heading">
            <span className="demo-kicker">Membership concept</span>
            <h2>Choose what fits your routine.</h2>
            <p>
              Example membership categories only. Add real plans and pricing
              before launch.
            </p>
          </div>
          <div className="gym-membership-grid">
            <article><span>01</span><h3>Open gym</h3><p>Flexible access to independent training.</p></article>
            <article><span>02</span><h3>Group training</h3><p>Structured sessions with a shared focus.</p></article>
            <article><span>03</span><h3>Personal coaching</h3><p>One-to-one guidance shaped around your goals.</p></article>
          </div>
        </section>

        <section className="demo-section gym-join" id="join">
          <div>
            <span className="demo-kicker">Get started</span>
            <h2>Ready to make your next move?</h2>
            <p>
              Preview a simple membership enquiry form. This demo does not
              submit personal details to a gym.
            </p>
          </div>
          <DemoInquiryForm mode="membership" buttonLabel="Preview enquiry" />
        </section>

        <footer className="demo-footer">
          <span>Gym website concept by Emexa Labs</span>
          <Link href="/projects">Back to Work <ArrowLeft aria-hidden="true" size={15} /></Link>
        </footer>
      </div>
    </div>
  );
}
