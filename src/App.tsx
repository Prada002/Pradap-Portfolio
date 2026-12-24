import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Preloader } from "./components/Preloader";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { About } from "./components/About";
import { SelectedWork } from "./components/SelectedWork";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [heroRevealing, setHeroRevealing] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const mainRef = useRef<HTMLDivElement>(null);

  const handleRevealStart = useCallback(() => {
    setHeroRevealing(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setHeroRevealing(true);
    setPreloaderDone(true);
  }, []);

  // Track active section for accessible navigation state
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            if (id) setActiveSection(id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Global scroll progress hairline + editorial reveals + parallax ghost numerals
  useEffect(() => {
    if (!preloaderDone || !mainRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Razor-thin top reading progress bar
      gsap.to(".scroll-progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
        },
      });

      // Reveal editorial blocks smoothly
      const revealNodes = gsap.utils.toArray<HTMLElement>(".editorial-reveal");
      revealNodes.forEach((node) => {
        gsap.fromTo(
          node,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: node,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // Draw section hairline dividers left-to-right
      const rules = gsap.utils.toArray<HTMLElement>(".section-header-rule");
      rules.forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.05,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: rule,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // Subtle scroll-linked parallax drift on giant background section numerals
      const ghosts = gsap.utils.toArray<HTMLElement>(".section-ghost-num");
      ghosts.forEach((num) => {
        gsap.fromTo(
          num,
          { y: 24 },
          {
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: num.closest(".section-header") || num,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      });

      // Staggered grids (focus areas & architecture flow)
      const staggerContainers = gsap.utils.toArray<HTMLElement>(
        ".about-focus-grid, .architecture-grid"
      );
      staggerContainers.forEach((grid) => {
        const cards = grid.querySelectorAll(".editorial-stagger");
        if (cards.length === 0) return;
        gsap.fromTo(
          cards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: grid,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, mainRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [preloaderDone]);

  return (
    <div ref={mainRef}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" />
      </div>

      <CustomCursor />

      <Preloader
        onRevealStart={handleRevealStart}
        onComplete={handlePreloaderComplete}
      />

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero ready={heroRevealing} />
        <Marquee />
        <About />
        <SelectedWork />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}

export default App;
