import type { Metadata } from "next";
import { AboutClosing } from "../../components/about/about-closing";
import { AboutHero } from "../../components/about/about-hero";
import { AboutHighlights } from "../../components/about/about-highlights";
import { AboutStory } from "../../components/about/about-story";
import { AboutValues } from "../../components/about/about-values";
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata: Metadata = createPageMetadata(
  "About",
  "Meet Emexa Labs, a technology and innovation company building useful digital solutions.",
  "/about",
);

export default function AboutPage() {
  return (
    <main className="about-page">
      <AboutHero />
      <AboutStory />
      <AboutHighlights />
      <AboutValues />
      <AboutClosing />
    </main>
  );
}
