import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function AboutClosing() {
  return (
    <section className="about-closing">
      <div className="container">
        <div className="about-closing-panel">
          <div className="about-closing-copy">
            <p className="about-pill">Let&apos;s Build Together</p>
            <h2>Have a Project in Mind?</h2>
            <p>Let&apos;s turn your ideas into a powerful digital solution.</p>
          </div>
          <Link className="button" href="/contact">
            Get in Touch
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
