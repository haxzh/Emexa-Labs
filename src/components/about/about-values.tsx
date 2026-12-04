import { aboutPrinciples } from "../../data/about";

export function AboutValues() {
  return (
    <section className="about-values-section">
      <div className="container">
        <div className="about-values-heading">
          <h2>The Principles That Drive Us</h2>
          <p>
            Our work is guided by principles that shape how we build,
            collaborate and grow.
          </p>
        </div>
        <div className="about-values-grid">
          {aboutPrinciples.map(({ title, description, icon: Icon }) => (
            <article className="about-value-card" key={title}>
              <Icon aria-hidden="true" size={23} strokeWidth={1.9} />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
