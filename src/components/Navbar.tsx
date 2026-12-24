import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "../data/portfolioData";
import { Magnetic } from "./Magnetic";

interface NavbarProps {
  activeSection: string;
}

function getChennaiTime(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istTime, setIstTime] = useState(() => getChennaiTime());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIstTime(getChennaiTime());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("drawer-lock", mobileOpen);
    document.body.classList.toggle("drawer-lock", mobileOpen);
    return () => {
      document.documentElement.classList.remove("drawer-lock");
      document.body.classList.remove("drawer-lock");
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`navbar ${scrolled ? "navbar-scrolled" : ""} ${
          mobileOpen ? "navbar-menu-open" : ""
        }`}
      >
      <div className="container navbar-inner">
        <div className="nav-left">
          <a
            href="#home"
            className="nav-brand"
            aria-label="Pradap M — Back to top"
            onClick={() => setMobileOpen(false)}
          >
            <span>PRADAP</span>
            <span className="red-dot">.</span>
          </a>

          {istTime && (
            <span className="nav-clock" aria-label={`Local time in Chennai: ${istTime} IST`}>
              <span className="nav-pulse-dot" aria-hidden="true" />
              <span>MAA · {istTime} IST</span>
            </span>
          )}
        </div>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Magnetic strength={0.18}>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary nav-cta"
            style={{ padding: "0.62rem 1.2rem" }}
          >
            <span className="btn-inner">
              <span>Resume</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </a>
        </Magnetic>

          <button
            type="button"
            className="nav-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="mobile-drawer-links" aria-label="Mobile sections">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-drawer-link ${activeSection === item.id ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                <span className="mobile-drawer-index">{item.index}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mobile-drawer-actions">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mobile-btn-brass"
              onClick={() => setMobileOpen(false)}
            >
              <span className="btn-inner">
                <span>View Resume</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>
            <a
              href={PROFILE.emailHref}
              className="btn mobile-btn-outline"
              onClick={() => setMobileOpen(false)}
            >
              <span className="btn-inner">{PROFILE.email}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
