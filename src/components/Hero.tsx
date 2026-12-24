import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Download, Volume2, VolumeX } from "lucide-react";
import { HERO_MEDIA, PROFILE } from "../data/portfolioData";
import { Magnetic } from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasAnimatedRef = useRef(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const showVideo =
    Boolean(HERO_MEDIA.videoSrc) && !videoFailed && !prefersReducedMotion;

  useEffect(() => {
    if (!showVideo || !ready || !videoRef.current) return;
    const videoEl = videoRef.current;
    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Autoplay restricted; poster remains visible
      });
    }
  }, [showVideo, ready]);

  // Scroll-linked subtle parallax (independent of entrance timeline so it never resets hero)
  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(".hero-character-outer", {
        y: -48,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to(".hero-bg-watermark", {
        x: -60,
        y: 30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // One-time choreographed hero entrance triggered synchronously as the preloader curtain lifts
  useEffect(() => {
    if (!ready || !sectionRef.current || prefersReducedMotion || hasAnimatedRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out", clearProps: "opacity,transform,clipPath" },
        onComplete: () => {
          hasAnimatedRef.current = true;
        },
      });

      tl.fromTo(
        ".hero-character-frame",
        { x: -48, opacity: 0, clipPath: "inset(0% 18% 0% 0%)" },
        {
          x: 0,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.05,
          ease: "power4.inOut",
        },
        0.05
      )
        .fromTo(
          ".hero-frame-backing",
          { opacity: 0, x: -12, y: -12 },
          { opacity: 1, x: 0, y: 0, duration: 0.72, ease: "power3.out" },
          0.45
        )
        .fromTo(
          ".hero-character-media",
          { scale: 1.07 },
          { scale: 1, duration: 1.25, ease: "power3.out" },
          0.08
        )
        .fromTo(
          ".hero-character-index",
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.42
        )
        .fromTo(
          ".hero-reveal-greeting",
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.6 },
          0.1
        )
        .fromTo(
          ".hero-reveal-name",
          { yPercent: 106, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.78 },
          0.2
        )
        .fromTo(
          ".hero-reveal-role",
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.68 },
          0.34
        )
        .fromTo(
          ".hero-reveal-subrole",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          0.46
        )
        .fromTo(
          ".hero-reveal-summary",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          0.56
        )
        .fromTo(
          ".hero-reveal-actions",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          0.66
        )
        .fromTo(
          ".hero-footer-bar",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.74
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, prefersReducedMotion]);

  const toggleSound = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`hero ${!ready && !prefersReducedMotion ? "hero-awaiting" : ""}`}
      aria-label="Introduction"
    >
      <div className="hero-bg-watermark" aria-hidden="true">
        FS
      </div>

      <div className="container" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div className="hero-grid">
          {/* Left Negative-Space Editorial Typography */}
          <div className="hero-copy">
            <div className="hero-line-mask">
              <div className="hero-greeting-row hero-reveal-greeting">
                <span className="eyebrow-rule" aria-hidden="true" />
                <p className="hero-greeting">{PROFILE.greeting}</p>
              </div>
            </div>

            <div className="hero-line-mask">
              <h1 className="hero-name hero-reveal-name">
                {PROFILE.displayName}
                <span className="hero-name-dot">.</span>
              </h1>
            </div>

            <div className="hero-line-mask">
              <p className="hero-role-primary hero-reveal-role">
                Full Stack{" "}
                <span className="serif-italic">Developer</span>
                <span className="red-dot">.</span>
              </p>
            </div>

            <div className="hero-role-secondary hero-reveal-subrole">
              {PROFILE.secondaryRoles.map((role, idx) => (
                <span
                  key={role}
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}
                >
                  {idx > 0 && (
                    <span className="hero-sep" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span>{role}</span>
                </span>
              ))}
            </div>

            <p className="hero-summary hero-reveal-summary">
              {PROFILE.introLine}
            </p>

            <div className="hero-actions hero-reveal-actions">
              <Magnetic>
                <a href="#work" className="btn btn-primary">
                  <span className="btn-inner">
                    <span>Selected Work</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <span className="btn-inner">
                    <span>Resume</span>
                    <Download size={14} aria-hidden="true" />
                  </span>
                </a>
              </Magnetic>

              <Magnetic>
                <a href="#contact" className="btn btn-ghost-red">
                  <span className="btn-inner">
                    <span>Contact</span>
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Right Third Character / Video Stage */}
          <div className="hero-stage">
            <div className="hero-character-outer">
              <span className="hero-character-index" aria-hidden="true">
                00 / {PROFILE.location.toUpperCase()}
              </span>

              <div className="hero-frame-backing" aria-hidden="true" />
              <div className="hero-character-frame">
                <div className="hero-character-accent" aria-hidden="true" />

                {showVideo ? (
                  <>
                    <video
                      ref={videoRef}
                      className="hero-character-media"
                      src={HERO_MEDIA.videoSrc}
                      poster={HERO_MEDIA.posterSrc}
                      playsInline
                      muted={isMuted}
                      preload="metadata"
                      onError={() => setVideoFailed(true)}
                    />
                    {HERO_MEDIA.hasAudio && (
                      <button
                        type="button"
                        className="hero-sound-toggle"
                        onClick={toggleSound}
                        aria-label={isMuted ? "Unmute introduction audio" : "Mute introduction audio"}
                      >
                        {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                        <span>{isMuted ? "Sound Off" : "Sound On"}</span>
                      </button>
                    )}
                  </>
                ) : (
                  <img
                    src={HERO_MEDIA.posterSrc}
                    alt={HERO_MEDIA.posterAlt}
                    className="hero-character-media"
                    loading="eager"
                  />
                )}

                <div className="hero-character-caption">
                  <div className="hero-caption-meta">
                    <span className="hero-caption-title">{PROFILE.name}</span>
                    <span className="hero-caption-sub">
                      React.js · Node.js · ~3 Yrs Exp
                    </span>
                  </div>
                  <span className="nav-pulse-dot" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Editorial Footer Strip */}
        <div className="hero-footer-bar">
          <span>CODOID INNOVATIONS · FULL STACK ARCHITECTURE</span>
          <a href="#about" className="hero-scroll-cue">
            <span>Scroll to explore</span>
            <span className="scroll-line-wrap" aria-hidden="true">
              <span className="scroll-line-runner" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
