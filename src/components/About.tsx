import {
  ARCHITECTURE_LAYERS,
  EDUCATION,
  FOCUS_AREAS,
  PROFILE,
} from "../data/portfolioData";

export function About() {
  return (
    <section id="about" className="section section-soft" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header editorial-reveal">
          <span className="section-ghost-num" aria-hidden="true">
            01
          </span>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-accent">01</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>About</span>
            </p>
            <h2 id="about-heading" className="section-title" style={{ marginTop: "0.85rem" }}>
              End-to-End <span className="serif-italic">Craft</span>
              <span className="red-dot">.</span>
            </h2>
          </div>
          <p className="section-lead">
            Full stack engineering spanning responsive React interfaces, Node.js REST APIs, real-time WebSocket data flows, and automated AWS deployment.
          </p>
          <div className="section-header-rule" aria-hidden="true" />
        </div>

        <div className="about-layout">
          <div className="editorial-reveal">
            <p className="about-statement">
              {PROFILE.aboutLeadStart}{" "}
              <span className="serif-italic">{PROFILE.aboutLeadItalic}</span>{" "}
              {PROFILE.aboutLeadEnd}
            </p>
            <p className="about-body">{PROFILE.aboutBody}</p>

            <div className="about-focus-grid">
              {FOCUS_AREAS.map((area) => (
                <article key={area.number} className="focus-card editorial-stagger">
                  <span className="focus-card-num">{area.number}</span>
                  <h3 className="focus-card-title">{area.title}</h3>
                  <p className="focus-card-desc">{area.description}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="about-sidebar editorial-reveal" aria-label="Profile and education summary">
            <div className="info-panel info-panel-accent">
              <span className="info-panel-label">Education</span>
              <h3 className="edu-degree">{EDUCATION.degree}</h3>
              <p className="edu-school">{EDUCATION.institution}</p>
              <div className="edu-meta">
                <span>{EDUCATION.period}</span>
                <span>{EDUCATION.location}</span>
              </div>
            </div>

            <div className="info-panel">
              <span className="info-panel-label">Snapshot</span>
              <div className="meta-row-list">
                <div className="meta-row">
                  <span className="meta-row-key">Role</span>
                  <span className="meta-row-val">Full Stack Developer</span>
                </div>
                <div className="meta-row">
                  <span className="meta-row-key">Core Stack</span>
                  <span className="meta-row-val">React.js &amp; Node.js</span>
                </div>
                <div className="meta-row">
                  <span className="meta-row-key">Experience</span>
                  <span className="meta-row-val">~3 Years</span>
                </div>
                <div className="meta-row">
                  <span className="meta-row-key">Cloud</span>
                  <span className="meta-row-val">AWS S3 · CloudFront · EC2</span>
                </div>
                <div className="meta-row">
                  <span className="meta-row-key">Location</span>
                  <span className="meta-row-val">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Full-Stack End-to-End Architecture Flow */}
        <div className="architecture-strip editorial-reveal">
          <p className="architecture-label">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span>End-to-End Delivery Flow</span>
          </p>
          <div className="architecture-grid">
            {ARCHITECTURE_LAYERS.map((node, idx) => (
              <div key={node.step} className="arch-node editorial-stagger">
                <div className="arch-node-top">
                  <span className="arch-step">{node.step}</span>
                  {idx < ARCHITECTURE_LAYERS.length - 1 && (
                    <span className="arch-arrow" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
                <p className="arch-layer">{node.label}</p>
                <h3 className="arch-title">{node.title}</h3>
                <p className="arch-detail">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
