import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HERO_MEDIA, PROFILE } from "../data/portfolioData";

interface PreloaderProps {
  onRevealStart?: () => void;
  onComplete: () => void;
}

export function Preloader({ onRevealStart, onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const revealStartedRef = useRef(false);
  const completedRef = useRef(false);
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
    onCompleteRef.current = onComplete;
  }, [onRevealStart, onComplete]);
  const [hidden, setHidden] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (!revealStartedRef.current) {
        revealStartedRef.current = true;
        onRevealStartRef.current?.();
      }
      if (!completedRef.current) {
        completedRef.current = true;
        onCompleteRef.current();
      }
      return;
    }

    let cancelled = false;
    const triggerRevealStart = () => {
      if (cancelled || revealStartedRef.current) return;
      revealStartedRef.current = true;
      onRevealStartRef.current?.();
    };
    const finishImmediately = () => {
      if (cancelled || completedRef.current) return;
      triggerRevealStart();
      completedRef.current = true;
      document.documentElement.classList.remove("preloader-lock");
      document.body.classList.remove("preloader-lock");
      setHidden(true);
      onCompleteRef.current();
    };

    document.documentElement.classList.add("preloader-lock");
    document.body.classList.add("preloader-lock");

    const preloadImage = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = HERO_MEDIA.posterSrc;
    });

    const preloadFonts =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const minDisplay = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 1100);
    });

    const maxTimeout = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 2400);
    });

    const assetsReady = Promise.race([
      Promise.all([preloadImage, preloadFonts, minDisplay]),
      maxTimeout,
    ]);

    const counterProxy = { value: 0 };

    const ctx = gsap.context(() => {
      const chars = containerRef.current?.querySelectorAll(".preloader-char");
      const roles = containerRef.current?.querySelector(".preloader-roles");
      const label = containerRef.current?.querySelector(".preloader-label");

      const introTl = gsap.timeline();

      if (chars && chars.length > 0) {
        introTl.fromTo(
          chars,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.045,
            ease: "power4.out",
          }
        );
      }

      if (roles) {
        introTl.fromTo(
          roles,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
          "-=0.4"
        );
      }

      if (label) {
        introTl.fromTo(
          label,
          { opacity: 0 },
          { opacity: 1, duration: 0.45 },
          0.15
        );
      }

      if (barRef.current) {
        introTl.to(
          barRef.current,
          { scaleX: 0.78, duration: 1.0, ease: "power2.inOut" },
          0.1
        );
      }

      introTl.to(
        counterProxy,
        {
          value: 78,
          duration: 1.0,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(
                Math.round(counterProxy.value)
              ).padStart(2, "0");
            }
          },
        },
        0.1
      );
    }, containerRef);

    const failsafeTimer = window.setTimeout(finishImmediately, 4200);

    assetsReady.then(() => {
      if (cancelled || completedRef.current || !containerRef.current) return;

      const exitTl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(failsafeTimer);
          finishImmediately();
        },
      });

      exitTl.to(counterProxy, {
        value: 100,
        duration: 0.38,
        ease: "power2.out",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(
              Math.round(counterProxy.value)
            ).padStart(2, "0");
          }
        },
      });

      if (barRef.current) {
        exitTl.to(
          barRef.current,
          { scaleX: 1, duration: 0.38, ease: "power2.out" },
          "<"
        );
      }

      exitTl.to(
        containerRef.current.querySelector(".preloader-center"),
        {
          y: -28,
          opacity: 0,
          duration: 0.38,
          ease: "power3.in",
        },
        "+=0.06"
      );

      exitTl.to(
        containerRef.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.85,
          ease: "power4.inOut",
          onStart: triggerRevealStart,
        },
        "-=0.2"
      );
    });

    return () => {
      cancelled = true;
      window.clearTimeout(failsafeTimer);
      document.documentElement.classList.remove("preloader-lock");
      document.body.classList.remove("preloader-lock");
      ctx.revert();
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      className="preloader"
      role="status"
      aria-live="polite"
      aria-label="Loading Pradap M portfolio"
    >
      <div className="preloader-top">
        <span>PORTFOLIO — 2026</span>
        <span>{PROFILE.location}</span>
      </div>

      <div className="preloader-center">
        <div className="preloader-name" aria-label={PROFILE.name}>
          {PROFILE.name.split("").map((char, idx) =>
            char === " " ? (
              <span
                key={`space-${idx}`}
                className="preloader-char-space"
                aria-hidden="true"
              />
            ) : (
              <span
                key={`${char}-${idx}`}
                className="preloader-char"
                aria-hidden="true"
              >
                {char}
              </span>
            )
          )}
        </div>
        <p className="preloader-roles">{PROFILE.preloaderRoles}</p>
      </div>

      <div className="preloader-bottom">
        <div className="preloader-progress-wrap">
          <div className="preloader-track" aria-hidden="true">
            <div ref={barRef} className="preloader-bar" />
          </div>
          <span className="preloader-label">INITIALIZING EXPERIENCE</span>
        </div>
        <span ref={counterRef} className="preloader-counter" aria-hidden="true">
          00
        </span>
      </div>
    </div>
  );
}
