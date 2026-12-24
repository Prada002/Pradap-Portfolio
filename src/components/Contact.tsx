import React, { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { Magnetic } from "./Magnetic";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable; mailto link remains active
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(PROFILE.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: `Portfolio Inquiry from ${formState.name}`,
        }),
      });

      const result = await response.json();
      if (result.ok) {
        setStatus("success");
        setFormState({ name: "", email: "", message: "" });
        window.setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <section id="contact" className="section section-soft" aria-labelledby="contact-heading">
        <div className="container">
          <div className="section-header editorial-reveal">
            <span className="section-ghost-num" aria-hidden="true">
              05
            </span>
            <div>
              <p className="eyebrow">
                <span className="eyebrow-accent">05</span>
                <span className="eyebrow-rule" aria-hidden="true" />
                <span>Contact</span>
              </p>
              <h2 id="contact-heading" className="section-title" style={{ marginTop: "0.85rem" }}>
                Let&apos;s <span className="serif-italic">Connect</span>
                <span className="red-dot">.</span>
              </h2>
            </div>
            <p className="section-lead">
              Open to Full Stack and React.js/Node.js opportunities. Reach out directly or send a note through the form below.
            </p>
            <div className="section-header-rule" aria-hidden="true" />
          </div>

          <div className="contact-layout">
            <div className="editorial-reveal">
              <h3 className="contact-headline">
                BUILD SOMETHING <span className="serif-italic">remarkable</span>
                <span className="red-dot">.</span>
              </h3>
              <p className="contact-sub">
                From clean React architectures and real-time WebSocket UIs to Node.js APIs and AWS deployments — let&apos;s talk about your next product or team.
              </p>

              <div className="contact-links">
                <div className="contact-row">
                  <span className="contact-row-label">Email</span>
                  <span className="contact-row-actions">
                    <a
                      href={PROFILE.emailHref}
                      className="contact-row-val"
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      <span>{PROFILE.email}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      className="copy-email-btn"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      {copied ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </span>
                </div>

                <a href={PROFILE.phoneHref} className="contact-row">
                  <span className="contact-row-label">Phone</span>
                  <span className="contact-row-val">
                    <span>{PROFILE.phone}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-row"
                >
                  <span className="contact-row-label">LinkedIn</span>
                  <span className="contact-row-val">
                    <span>Pradap M</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-row"
                >
                  <span className="contact-row-label">GitHub</span>
                  <span className="contact-row-val">
                    <span>Prada002</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </a>

                <div className="contact-row" style={{ cursor: "default" }}>
                  <span className="contact-row-label">Location</span>
                  <span className="contact-row-val">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-form-card editorial-reveal">
              <h3
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  marginBottom: "1.75rem",
                }}
              >
                Send a <span className="serif-italic">Message</span>
                <span className="red-dot">.</span>
              </h3>

              <form onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    placeholder="Alex Morgan"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-input"
                    placeholder="alex@company.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    className="form-input"
                    placeholder="Tell me about the role or project..."
                    style={{ resize: "vertical" }}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, message: e.target.value }))
                    }
                    required
                  />
                </div>

                {status === "success" && (
                  <p className="form-feedback form-feedback-success" role="status">
                    Message sent successfully. Thank you for reaching out — I will get back to you shortly.
                  </p>
                )}

                {status === "error" && (
                  <p className="form-feedback form-feedback-error" role="alert">
                    Something went wrong sending your message. Please email {PROFILE.email} directly.
                  </p>
                )}

                <Magnetic strength={0.12}>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: "100%" }}
                    disabled={status === "submitting"}
                  >
                    <span className="btn-inner">
                      <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
                      <Send size={14} aria-hidden="true" />
                    </span>
                  </button>
                </Magnetic>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-wordmark-row editorial-reveal">
            <div className="footer-wordmark">
              PRADAP M<span className="red-dot">.</span>
            </div>
            <Magnetic>
              <a href="#home" className="footer-top-btn" aria-label="Scroll back to top">
                <span>Back to Top</span>
                <ArrowUp size={14} aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          <div className="footer-inner">
            <span>
              © {new Date().getFullYear()} {PROFILE.name} — FULL STACK DEVELOPER · CHENNAI, INDIA
            </span>
            <div className="footer-links">
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={PROFILE.emailHref}>Email</a>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
