import type { Metadata } from "next";
import Link from "next/link";
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata: Metadata = createPageMetadata(
  "Terms",
  "Terms and conditions for the Emexa Labs website.",
  "/terms",
);

export default function TermsPage() {
  return (
    <section className="page-hero">
      <div className="container legal-copy">
        <h1>Terms and conditions.</h1>
        <p>
          Add reviewed terms and correct legal details before launch.
        </p>
        <div className="legal-status">
          This page is a publishing placeholder, not a complete terms document.
        </div>
        <p><Link className="text-link" href="/contact">Contact Emexa Labs</Link></p>
      </div>
    </section>
  );
}
