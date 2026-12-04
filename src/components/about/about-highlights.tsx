import { aboutMetrics, aboutStatements } from "../../data/about";

export function AboutHighlights() {
  return (
    <>
      <section className="about-metrics" aria-label="Company highlights">
        <div className="container about-metrics-grid">
          {aboutMetrics.map(({ value, label, icon: Icon }) => (
            <div className="about-metric" key={label}>
              <Icon aria-hidden="true" size={27} strokeWidth={1.8} />
              <div>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-mission-section">
        <div className="container about-mission-grid">
          {aboutStatements.map(({ title, description, variant, icon: Icon }) => (
            <article
              className={`about-statement-card about-${variant}-card`}
              key={variant}
            >
              <span className="about-statement-icon">
                <Icon aria-hidden="true" size={27} strokeWidth={1.8} />
              </span>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
