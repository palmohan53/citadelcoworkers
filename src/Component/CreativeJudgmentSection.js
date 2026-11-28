import React from "react";

/*
  Usage in the service page (sectionMap):
    CreativeJudgment: <CreativeJudgmentSection />
  Content below is built in. If you pass data from services.json
  (data={currentService?.CreativeJudgment}) that data is used instead.
*/

const DEFAULT_DATA = {
  title: "Where Creative Judgment Meets Smarter Technology",
  description:
    "Visual design that looks distinctive, not merely polished, gets rewarded. Audiences are tired of generic, machine-smooth imagery, so craft, personality and consistency matter more than ever.",
  items: [
    {
      icon: "texture",
      title: "Human craft and texture",
      body: "Hand-drawn marks, grain and tactile detail give brands warmth that AI-perfect visuals lack. Our designers add it with intent.",
    },
    {
      icon: "type",
      title: "Bold, expressive type",
      body: "Strong typography carries personality and hierarchy across channels, from ad creatives to decks and stays legible at every size.",
    },
    {
      icon: "motion",
      title: "Motion-ready brand systems",
      body: "Identities are built to move. Logos, type and colour are prepared so animation and video extend the brand rather than fight it.",
    },
    {
      icon: "accessible",
      title: "Accessible by default",
      body: "Colour contrast, readable sizes and clear structure are checked as part of design, not fixed afterwards.",
    },
    {
      icon: "formats",
      title: "Every format, from one source",
      body: "Social, web, print and presentation versions are produced from a single system, so your brand looks the same wherever it appears.",
    },
  ],
};

const pad = (n) => String(n).padStart(2, "0");

/* Small line icons, picked by the "icon" key in JSON */
const ICONS = {
  texture: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path className="cj-draw" d="M6 30c4-8 8-8 11 0s7 8 10 0 7-8 10 0 5 6 5 6" />
      <circle cx="12" cy="14" r="1.6" className="cj-fill" />
      <circle cx="22" cy="10" r="1.2" className="cj-fill" />
      <circle cx="31" cy="15" r="1.8" className="cj-fill" />
      <circle cx="40" cy="11" r="1.2" className="cj-fill" />
    </svg>
  ),
  type: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M7 38 17 10h2l10 28M11 28h14" />
      <path className="cj-draw" d="M41 24c-2-3-9-3-10 3s4 9 10 4V21v17" />
    </svg>
  ),
  motion: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M19 14v20l16-10z" className="cj-shift" />
      <path className="cj-draw" d="M5 18h8M3 24h10M5 30h8" />
    </svg>
  ),
  accessible: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="16" />
      <path d="M24 8a16 16 0 0 1 0 32z" className="cj-fill cj-pulse" />
      <path d="M17 24h3M28 24h3" />
    </svg>
  ),
  formats: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="m24 8 17 8-17 8-17-8z" className="cj-shift" />
      <path d="m7 24 17 8 17-8" />
      <path d="m7 32 17 8 17-8" />
    </svg>
  ),
};

const CreativeJudgmentSection = ({ data }) => {
  // JSON data if passed (section object or whole service), otherwise built-in content
  const fromProps = data?.items ? data : data?.CreativeJudgment;
  const section = fromProps?.items?.length ? fromProps : DEFAULT_DATA;
  const items = section.items || [];

  if (!items.length) return null;

  return (
    <>
      <style>{`
        .cj-section {
          --cj-blue: #204ecf;
          --cj-soft: rgba(32, 78, 207, 0.06);
          --cj-line: rgba(32, 78, 207, 0.18);
          --cj-ink: #000;
          --cj-text: rgba(0, 0, 0, 0.68);

          position: relative;
          overflow: hidden;
          padding: 90px 0;
          background: #f4f6fd;
          font-family: inherit;
          color: var(--cj-ink);
        }

        .cj-section *,
        .cj-section *::before,
        .cj-section *::after { box-sizing: border-box; }

        /* faint moving grid in the background */
        .cj-section::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            linear-gradient(var(--cj-line) 1px, transparent 1px) 0 0 / 64px 64px,
            linear-gradient(90deg, var(--cj-line) 1px, transparent 1px) 0 0 / 64px 64px;
          opacity: 0.35;
          -webkit-mask: radial-gradient(60% 55% at 85% 10%, #000, transparent 75%);
          mask: radial-gradient(60% 55% at 85% 10%, #000, transparent 75%);
          animation: cjGrid 20s linear infinite;
        }

        /* bento grid */
        .cj-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 18px;
        }

        .cj-card {
          position: relative;
          grid-column: span 2;
          display: flex;
          flex-direction: column;
          min-height: 250px;
          padding: 28px;
          border: 1px solid var(--cj-line);
          border-radius: 22px;
          background: #fff;
          overflow: hidden;
          isolation: isolate;
          transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease, color .35s ease;
          opacity: 0;
          animation: cjRise .7s cubic-bezier(.2,.7,.2,1) forwards;
        }
        .cj-card:nth-child(1) { grid-column: span 4; animation-delay: .05s; }
        .cj-card:nth-child(2) { animation-delay: .15s; }
        .cj-card:nth-child(3) { animation-delay: .25s; }
        .cj-card:nth-child(4) { animation-delay: .35s; }
        .cj-card:nth-child(5) { animation-delay: .45s; }

        /* blue wipe on hover */
        .cj-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: var(--cj-blue);
          clip-path: circle(0% at 100% 0%);
          transition: clip-path .6s cubic-bezier(.7,0,.2,1);
        }
        .cj-card:hover {
          transform: translateY(-6px);
          border-color: var(--cj-blue);
          box-shadow: 0 22px 44px rgba(32, 78, 207, 0.16);
        }
        .cj-card:hover::before { clip-path: circle(150% at 100% 0%); }

        .cj-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cj-num {
          font-size: 14px;
          font-weight: 800;
          letter-spacing: .14em;
          color: var(--cj-blue);
          transition: color .35s ease;
        }

        .cj-icon {
          display: grid;
          place-items: center;
          width: 58px;
          height: 58px;
          border-radius: 16px;
          background: var(--cj-soft);
          color: var(--cj-blue);
          transition: background .35s ease, color .35s ease, transform .5s ease;
        }
        .cj-icon svg {
          width: 34px;
          height: 34px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2.2;
          stroke-linecap: round;
          stroke-linejoin: round;
          overflow: visible;
        }
        .cj-icon .cj-fill { fill: currentColor; stroke: none; }

        .cj-card h3 {
          margin: 0 0 10px;
          font-size: 21px;
          line-height: 1.25;
          letter-spacing: -0.02em;
          font-weight: 800;
          color: var(--cj-ink);
          transition: color .35s ease;
        }
        .cj-card p {
          margin: 0;
          font-size: 15.5px;
          line-height: 1.7;
          color: var(--cj-text);
          transition: color .35s ease;
        }

        .cj-card:hover .cj-num,
        .cj-card:hover h3 { color: #fff; }
        .cj-card:hover p { color: rgba(255, 255, 255, 0.88); }
        .cj-card:hover .cj-icon {
          background: rgba(255, 255, 255, 0.16);
          color: #fff;
          transform: rotate(-8deg) scale(1.06);
        }

        /* featured first card: brand blue by default */
        .cj-card:nth-child(1) {
          background: var(--cj-blue);
          border-color: var(--cj-blue);
          min-height: 290px;
        }
        .cj-card:nth-child(1)::before { background: #fff; }
        .cj-card:nth-child(1) .cj-num,
        .cj-card:nth-child(1) h3 { color: #fff; }
        .cj-card:nth-child(1) p { color: rgba(255, 255, 255, 0.88); }
        .cj-card:nth-child(1) h3 { font-size: clamp(24px, 2.6vw, 32px); }
        .cj-card:nth-child(1) .cj-icon { background: rgba(255, 255, 255, 0.16); color: #fff; }
        .cj-card:nth-child(1):hover .cj-num,
        .cj-card:nth-child(1):hover h3 { color: var(--cj-blue); }
        .cj-card:nth-child(1):hover p { color: rgba(0, 0, 0, 0.68); }
        .cj-card:nth-child(1):hover .cj-icon { background: var(--cj-soft); color: var(--cj-blue); }

        /* icon motion */
        .cj-draw {
          stroke-dasharray: 80;
          stroke-dashoffset: 80;
          animation: cjDraw 2.6s ease-in-out infinite alternate;
        }
        .cj-shift { animation: cjShift 2.4s ease-in-out infinite; transform-box: fill-box; }
        .cj-pulse { animation: cjPulse 2.4s ease-in-out infinite; }

        @keyframes cjRise {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes cjGrid { to { background-position: 64px 64px, 64px 64px; } }
        @keyframes cjDraw { to { stroke-dashoffset: 0; } }
        @keyframes cjShift {
          0%, 100% { transform: translateX(0); }
          50%      { transform: translateX(3px); }
        }
        @keyframes cjPulse {
          0%, 100% { opacity: 1; }
          50%      { opacity: .45; }
        }

        /* reveal on scroll where supported (pure CSS) */
        @supports (animation-timeline: view()) {
          .cj-card {
            animation: cjRise linear both;
            animation-timeline: view();
            animation-range: entry 0% cover 25%;
          }
        }

        @media (max-width: 991px) {
          .cj-card,
          .cj-card:nth-child(1) { grid-column: span 3; }
          .cj-card:nth-child(1) { grid-column: span 6; }
        }

        @media (max-width: 600px) {
          .cj-section { padding: 60px 0; }
          .cj-grid { grid-template-columns: 1fr; gap: 14px; }
          .cj-card,
          .cj-card:nth-child(1) { grid-column: auto; min-height: 0; padding: 24px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .cj-section *,
          .cj-section::before { animation: none !important; transition: none !important; }
          .cj-card { opacity: 1; }
          .cj-draw { stroke-dashoffset: 0; }
        }
      `}</style>

      <section className="cj-section">
        <div className="container" style={{ position: "relative" }}>
          <div className="sectionHeading text-center mb-5">
            {section.title && <h2>{section.title}</h2>}
            {section.description && (
              <p dangerouslySetInnerHTML={{ __html: section.description }} />
            )}
          </div>

          <div className="cj-grid">
            {items.map((item, index) => (
              <article className="cj-card" key={index}>
                <div className="cj-top">
                  <span className="cj-num">{pad(index + 1)}</span>
                  <span className="cj-icon">{ICONS[item.icon] || ICONS.formats}</span>
                </div>

                {item.title && <h3>{item.title}</h3>}
                {item.body && (
                  <p dangerouslySetInnerHTML={{ __html: item.body }} />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default CreativeJudgmentSection;