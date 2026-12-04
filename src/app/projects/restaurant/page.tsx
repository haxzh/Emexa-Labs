import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { DemoInquiryForm } from "../../../components/demos/demo-inquiry-form";
import { createPageMetadata } from "../../../lib/site-metadata";

export const metadata: Metadata = createPageMetadata(
  "Restaurant Website Concept",
  "A responsive restaurant website concept by Emexa Labs.",
  "/projects/restaurant",
);

const menuHighlights = [
  {
    name: "The house burger",
    description: "Grilled vegetables, greens and a bright house dressing.",
    label: "From the grill",
    image: "/images/projects/restaurant-burger.jpg",
    imageAlt: "A freshly prepared double cheeseburger on a wooden board",
  },
  {
    name: "Stone-baked pizza",
    description: "Tomato, herbs and a crisp, golden base.",
    label: "Made to share",
    image: "/images/projects/restaurant-pizza.jpg",
    imageAlt: "Stone-baked pizza with tomato, cheese and herbs",
  },
  {
    name: "Garden pasta",
    description: "Seasonal greens, olive oil and fresh herbs.",
    label: "From the kitchen",
    image: "/images/projects/restaurant-pasta.jpg",
    imageAlt: "Pesto pasta with cherry tomatoes on a white plate",
  },
];

export default function RestaurantDemoPage() {
  return (
    <div className="demo-site restaurant-demo">
      <header className="demo-header">
        <div className="demo-container demo-header-inner">
          <Link className="demo-back-link" href="/projects">
            <ArrowLeft aria-hidden="true" size={16} />
            Emexa Labs / Work
          </Link>
          <Link className="demo-wordmark" href="#restaurant-top">
            Our <span>Restaurant</span>
          </Link>
          <nav className="demo-nav" aria-label="Restaurant concept navigation">
            <a href="#menu">Menu</a>
            <a href="#story">Our story</a>
            <a href="#reserve">Reservations</a>
          </nav>
          <a className="demo-button demo-header-button" href="#reserve">
            Book a table <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </header>

      <div className="demo-container">
        <section className="restaurant-hero" id="restaurant-top">
          <div className="restaurant-hero-copy">
            <span className="demo-kicker">Restaurant website concept</span>
            <h1>Good food. Great company.</h1>
            <p>
              A warm, responsive restaurant experience with a menu that is easy
              to explore on every screen.
            </p>
            <div className="demo-actions">
              <a className="demo-button" href="#menu">
                Explore the sample menu
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <a className="demo-secondary-link" href="#reserve">Reserve a table</a>
            </div>
            <p className="demo-concept-note">
              Sample concept · Menu details are placeholders
            </p>
          </div>
          <figure className="restaurant-hero-art">
            <Image
              className="restaurant-hero-photo"
              src="/images/projects/restaurant-interior.jpg"
              alt="A warmly lit restaurant dining room with set tables"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
            />
            <span className="restaurant-photo-tag">
              A sample dining room
            </span>
            <figcaption className="restaurant-photo-caption">
              <span>A table for good things</span>
              <span>Restaurant concept</span>
            </figcaption>
          </figure>
        </section>

        <section className="demo-section restaurant-menu" id="menu">
          <div className="demo-section-heading">
            <span className="demo-kicker">A sample menu</span>
            <h2>Made to bring people together.</h2>
            <p>
              A small preview of how signature dishes and menu categories can
              be presented online.
            </p>
          </div>
          <div className="restaurant-menu-grid">
            {menuHighlights.map((item) => (
              <article className="restaurant-menu-card" key={item.name}>
                <div className="restaurant-dish-art">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    width={1000}
                    height={760}
                    sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="restaurant-menu-copy">
                  <span>{item.label}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="restaurant-menu-footer">
            <p>Sample dishes and descriptions are placeholders for this concept.</p>
            <a className="restaurant-story-link" href="#reserve">
              Plan a table <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </section>

        <section className="demo-section restaurant-story" id="story">
          <div className="restaurant-story-copy">
            <span className="demo-kicker">A welcoming experience</span>
            <h2>A little more time around the table.</h2>
            <p>
              A restaurant website should feel like an invitation. This
              concept pairs a warm visual story with the details guests need
              before they arrive.
            </p>
            <div className="restaurant-story-points">
              <p><span>01</span> A menu that is easy to browse</p>
              <p><span>02</span> A clear, welcoming first impression</p>
              <p><span>03</span> A simple reservation preview</p>
            </div>
            <a className="restaurant-story-link" href="#reserve">
              Request a table <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
          <figure className="restaurant-story-image">
            <Image
              src="/images/projects/restaurant-hero.jpg"
              alt="A colorful sample dish presented in a ceramic bowl"
              fill
              sizes="(max-width: 760px) 100vw, 42vw"
            />
            <figcaption>Sample food photography</figcaption>
          </figure>
        </section>

        <section className="demo-section restaurant-reservation" id="reserve">
          <div className="restaurant-reservation-copy">
            <span className="demo-kicker">Reservation preview</span>
            <h2>Make room for a good meal.</h2>
            <p>
              Try the reservation form layout. This demo does not contact a
              restaurant or create a booking.
            </p>
          </div>
          <DemoInquiryForm mode="reservation" buttonLabel="Preview reservation" />
        </section>

        <footer className="demo-footer">
          <span>Restaurant website concept by Emexa Labs</span>
          <a href="https://unsplash.com/" target="_blank" rel="noreferrer">
            Photography via Unsplash
          </a>
          <Link href="/projects">Back to Work <ArrowLeft aria-hidden="true" size={15} /></Link>
        </footer>
      </div>
    </div>
  );
}
