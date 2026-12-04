import type { Metadata } from "next";
import Link from "next/link";
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata: Metadata = createPageMetadata(
  "Privacy",
  "Privacy information for the Emexa Labs website.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <section className="page-hero">
      <div className="container legal-copy">
        <h1>Privacy information.</h1>
        <p>
          Publish a reviewed policy before enabling forms or launching.
        </p>
        <div className="legal-status">
          This page is a publishing placeholder, not a complete privacy policy.
        </div>
        <p><Link className="text-link" href="/contact">Contact Emexa Labs</Link></p>
      </div>
    </section>
  );
}
