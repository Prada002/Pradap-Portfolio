import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timelineRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 78%",
            end: "bottom 65%",
            scrub: 0.5,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section section-white" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header editorial-reveal">
          <span className="section-ghost-num" aria-hidden="true">
            04
          </span>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-accent">04</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>Experience &amp; Education</span>
            </p>
            <h2 id="experience-heading" className="section-title" style={{ marginTop: "0.85rem" }}>
              Career <span className="serif-italic">Timeline</span>
              <span className="red-dot">.</span>
            </h2>
          </div>
          <p className="section-lead">
            End-to-end full stack delivery, AWS deployment pipelines, real-time architecture, and engineering education.
          </p>
          <div className="section-header-rule" aria-hidden="true" />
        </div>

        <div ref={timelineRef} className="timeline">
          <div className="timeline-track" aria-hidden="true" />
          <div className="timeline-progress" aria-hidden="true" />

          {EXPERIENCE.map((item) => (
            <article key={item.id} className="timeline-item editorial-reveal">
              <span
                className={`timeline-marker ${item.isPrimary ? "" : "timeline-marker-secondary"}`}
                aria-hidden="true"
              />
              <div className="timeline-card">
                <div className="timeline-top">
                  <div>
                    <span className="timeline-type-tag">{item.type}</span>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-org">{item.organization}</p>
                  </div>
                  <div className="timeline-meta">
                    <span className="timeline-period">{item.period}</span>
                    <span>{item.location}</span>
                  </div>
                </div>

                <ul className="timeline-highlights">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
