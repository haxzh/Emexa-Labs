import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { NewsletterForm } from "./newsletter-form";
import { navigation, services } from "../data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <BrandMark />
            <p>
              Websites, AI automation and custom digital solutions for
              businesses building what comes next.
            </p>
          </div>
          <div>
            <h2 className="footer-title">Explore</h2>
            <ul className="footer-links">
              {navigation.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer-title">Services</h2>
            <ul className="footer-links">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer-title">Studio notes</h2>
            <p className="footer-brand">
              Occasional notes on websites, automation and digital work.
            </p>
            <div className="newsletter-block">
              <NewsletterForm />
            </div>
            <p className="newsletter-note">
              {process.env.NEXT_PUBLIC_NEWSLETTER_FORM_ENDPOINT
                ? "Sign-up uses the connected newsletter service."
                : "Sign-up needs a connected newsletter service."}
            </p>
            <h3 className="footer-title footer-social-title">Social profiles</h3>
            <ul className="footer-links social-list" aria-label="Social profiles to be added">
              <li>Instagram</li>
              <li>LinkedIn</li>
              <li>YouTube</li>
              <li>GitHub</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Emexa Labs</span>
          <nav className="footer-legal" aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
