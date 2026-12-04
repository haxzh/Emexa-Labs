import Image from "next/image";
import { aboutStoryPillars } from "../../data/about";

export function AboutStory() {
  return (
    <section className="about-story" id="our-story">
      <div className="container about-story-grid">
        <Image
          className="about-story-image"
          src="/images/about/studio-workspace.webp"
          alt="A warmly lit Emexa Labs workspace with the brand on a monitor."
          width={939}
          height={705}
          sizes="(max-width: 48rem) 100vw, 44vw"
        />
        <div className="about-story-copy">
          <h2>
            The Story Behind
            <span className="about-highlight">Emexa Labs</span>
          </h2>
          <p>
            Emexa Labs started with a simple vision: to make technology more
            accessible, useful and impactful for businesses of all sizes.
          </p>
          <p>
            Today, we work with startups, growing brands and enterprises to
            build modern websites, AI-powered systems and custom digital
            solutions that solve real business problems.
          </p>
          <div className="about-story-pillars">
            {aboutStoryPillars.map(({ title, description, icon: Icon }) => (
              <article className="about-story-pillar" key={title}>
                <Icon aria-hidden="true" size={20} strokeWidth={1.9} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
