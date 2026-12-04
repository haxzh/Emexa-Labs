import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "../../components/contact-form";
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata: Metadata = createPageMetadata(
  "Contact",
  "Share a project brief with Emexa Labs and start a conversation about digital solutions.",
  "/contact",
);

export default function ContactPage() {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero-grid">
          <div>
            <h1>Tell us what you’re building.</h1>
          </div>
          <p>
            Share a project brief and we’ll get back to you.
          </p>
        </div>
        <div className="contact-panel contact-page-panel">
          <div className="contact-copy">
            <h2>Start with the details.</h2>
            <p>
              Tell us what needs to change, who it is for and what you want the
              result to make easier.
            </p>
            <ul className="contact-detail-list">
              <li><Mail aria-hidden="true" size={20} /><span>Email address to be added</span></li>
              <li><Phone aria-hidden="true" size={20} /><span>Phone number to be added</span></li>
              <li><MapPin aria-hidden="true" size={20} /><span>Location to be added</span></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
