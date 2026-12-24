import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "../data/portfolioData";

export function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  // Animate project rows smoothly whenever the filter changes
  useEffect(() => {
    if (!listRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-row",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, listRef);

    return () => ctx.revert();
  }, [activeFilter]);

  // Lock scroll & support keyboard navigation when case study drawer is open
  useEffect(() => {
    if (!selectedProject) return;
    document.documentElement.classList.add("drawer-lock");
    document.body.classList.add("drawer-lock");

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (e.key === "ArrowRight") {
        const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      } else if (e.key === "ArrowLeft") {
        const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.classList.remove("drawer-lock");
      document.body.classList.remove("drawer-lock");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const currentIdx = selectedProject
    ? PROJECTS.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const openAdjacent = (direction: -1 | 1) => {
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + direction + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
  };

  return (
    <>
      <section id="work" className="section section-white" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-header editorial-reveal">
            <span className="section-ghost-num" aria-hidden="true">
              02
            </span>
            <div>
              <p className="eyebrow">
                <span className="eyebrow-accent">02</span>
                <span className="eyebrow-rule" aria-hidden="true" />
                <span>Selected Work</span>
              </p>
              <h2 id="work-heading" className="section-title" style={{ marginTop: "0.85rem" }}>
                Production <span className="serif-italic">Systems</span>
                <span className="red-dot">.</span>
              </h2>
            </div>
            <p className="section-lead">
              Delivered at Codoid Innovations Pvt Ltd. Filter by discipline or select any project to inspect its full engineering breakdown.
            </p>
            <div className="section-header-rule" aria-hidden="true" />
          </div>

          <div className="filter-bar editorial-reveal" role="tablist" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map((filter) => {
              const count =
                filter.id === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === filter.id).length;

              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter.id}
                  className={`filter-tab ${activeFilter === filter.id ? "active" : ""}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  <span>{filter.label}</span>
                  <span className="filter-count">0{count}</span>
                </button>
              );
            })}
          </div>

          <div ref={listRef} className="projects-list">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="project-row"
                data-cursor-hover
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.title} details`}
              >
                <div>
                  <div className="project-row-head">
                    <span className="project-number">{project.number}</span>
                    <span className="project-tag-pill">{project.highlightTag}</span>
                    <span className="project-period">{project.period}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-problem">{project.summary}</p>
                </div>

                <div className="project-row-right">
                  <ul className="project-contributions-preview">
                    {project.contributions.slice(0, 2).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  <div className="project-row-footer">
                    <div className="tech-tags" aria-label={`Tech stack for ${project.title}`}>
                      {project.stack.slice(0, 5).map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 5 && (
                        <span className="tech-tag">+{project.stack.length - 5}</span>
                      )}
                    </div>

                    <span className="project-inspect-btn">
                      <span>Case Study</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Slide-Over Project Case Study Drawer */}
      {selectedProject && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="drawer-panel">
            <div className="drawer-top">
              <p className="eyebrow">
                <span className="eyebrow-accent">{selectedProject.number}</span>
                <span className="eyebrow-rule" aria-hidden="true" />
                <span>{selectedProject.highlightTag}</span>
              </p>

              <button
                type="button"
                className="drawer-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <span>Close</span>
                <X size={14} aria-hidden="true" />
              </button>
            </div>

            <h3 id="drawer-project-title" className="drawer-title">
              {selectedProject.title}
              <span className="red-dot">.</span>
            </h3>

            <div className="drawer-meta">
              <span>{selectedProject.roleLabel}</span>
              <span>{selectedProject.period}</span>
            </div>

            <div className="drawer-section">
              <span className="drawer-section-label">Overview</span>
              <p style={{ color: "var(--ink-secondary)", fontSize: "1.04rem", lineHeight: 1.75 }}>
                {selectedProject.summary}
              </p>
            </div>

            <div className="drawer-section">
              <span className="drawer-section-label">Key Contributions</span>
              <ul className="drawer-list">
                {selectedProject.contributions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="drawer-section">
              <span className="drawer-section-label">Technology Stack</span>
              <div className="tech-tags">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="tech-tag"
                    style={{ backgroundColor: "var(--bg-soft)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="drawer-nav-footer">
              <button
                type="button"
                className="drawer-close-btn"
                onClick={() => openAdjacent(-1)}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                className="drawer-close-btn"
                onClick={() => openAdjacent(1)}
              >
                <span>Next Project</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
