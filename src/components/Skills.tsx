import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { SKILL_CATEGORIES, SKILL_FILTERS } from "../data/portfolioData";

type SkillFilterId = (typeof SKILL_FILTERS)[number]["id"];

export function Skills() {
  const [activeGroup, setActiveGroup] = useState<SkillFilterId>("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleCategories = useMemo(() => {
    if (activeGroup === "all") return SKILL_CATEGORIES;
    return SKILL_CATEGORIES.filter((cat) => cat.group === activeGroup);
  }, [activeGroup]);

  useEffect(() => {
    if (!gridRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skill-group-card",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeGroup]);

  return (
    <section id="skills" className="section section-soft" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header editorial-reveal">
          <span className="section-ghost-num" aria-hidden="true">
            03
          </span>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-accent">03</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>Technical Skills</span>
            </p>
            <h2 id="skills-heading" className="section-title" style={{ marginTop: "0.85rem" }}>
              Core <span className="serif-italic">Capabilities</span>
              <span className="red-dot">.</span>
            </h2>
          </div>
          <p className="section-lead">
            Full stack capabilities spanning frontend architecture, Node.js APIs, MongoDB, AWS cloud deployment, testing, and AI-assisted development.
          </p>
          <div className="section-header-rule" aria-hidden="true" />
        </div>

        <div className="filter-bar editorial-reveal" role="tablist" aria-label="Filter skills by domain">
          {SKILL_FILTERS.map((filter) => {
            const count =
              filter.id === "all"
                ? SKILL_CATEGORIES.length
                : SKILL_CATEGORIES.filter((c) => c.group === filter.id).length;

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeGroup === filter.id}
                className={`filter-tab ${activeGroup === filter.id ? "active" : ""}`}
                onClick={() => setActiveGroup(filter.id)}
              >
                <span>{filter.label}</span>
                <span className="filter-count">{String(count).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>

        <div ref={gridRef} className="skills-grid">
          {visibleCategories.map((category) => (
            <article key={category.index} className="skill-group-card">
              <div className="skill-group-head">
                <h3 className="skill-group-title">{category.title}</h3>
                <span className="skill-group-index">{category.index}</span>
              </div>
              <div className="skill-pill-list">
                {category.items.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
