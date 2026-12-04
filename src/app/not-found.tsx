import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="container not-found-grid">
        <div className="not-found-copy">
          <p className="not-found-code" aria-label="Error 404">
            404
          </p>
          <p className="not-found-kicker">Page not found</p>
          <h1 id="not-found-title">This orbit has gone off course.</h1>
          <p className="not-found-description">
            The page you are looking for may have moved, changed, or no longer
            exists. Let&apos;s get you back to familiar territory.
          </p>
          <div className="not-found-actions">
            <Link className="button" href="/">
              <ArrowLeft aria-hidden="true" size={18} />
              Back to home
            </Link>
            <Link className="text-link" href="/services">
              Explore services
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>

        <figure className="not-found-art" data-slot="not-found">
          <Image
            src="/images/emexa-orbit.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 960px) 100vw, 46vw"
          />
          <div className="not-found-art-mark" aria-hidden="true">
            <span>404</span>
          </div>
        </figure>
      </div>
    </section>
  );
}
