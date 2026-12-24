import { MARQUEE_ITEMS } from "../data/portfolioData";

export function Marquee() {
  return (
    <div className="marquee-band" aria-label="Core technologies and cloud stack">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
            {MARQUEE_ITEMS.map((item) => (
              <span key={`${dup}-${item}`} className="marquee-item">
                <span>{item}</span>
                <span className="marquee-dot" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
