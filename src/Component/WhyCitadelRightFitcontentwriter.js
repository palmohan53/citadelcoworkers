import React, { useState } from "react";

/*
  Data comes from services.json â†’ service.WhyCitadelRightFit
  Usage in the service page:
    <WhyCitadelRightFit data={service.WhyCitadelRightFit} />
  (passing the whole service object also works: data={service})
*/

const pad = (n) => String(n).padStart(2, "0");

const WhyCitadelRightFit = ({ data }) => {
  const [activeTab, setActiveTab] = useState(0);

  // accept either the section object or the whole service object
  const section = data?.challenges ? data : data?.WhyCitadelRightFit;
  const challenges = section?.challenges || [];

  if (!challenges.length) return null;

  const safeIndex = activeTab < challenges.length ? activeTab : 0;
  const activeContent = challenges[safeIndex];

  const challengeLabel = section.challengeLabel || "Challenge";
  const solutionLabel = section.solutionLabel || "How Citadel Coworkers solves it";
  const benefitLabel = section.benefitLabel || "Why it works";

  return (
    <>
      <style>{`
        .rcw-fit-section {
          --fit-blue: #204ecf;
          --fit-bg: #ffffff;
          --fit-ink: #0d1330;
          --fit-muted: #55607f;
          --fit-line: #c9d3f3;
          --fit-soft: #f3f6ff;

          padding: 72px 20px;
          border-top: 1px solid var(--fit-line);
          background: var(--fit-bg);
          color: var(--fit-ink);
          font-family: inherit;
          box-sizing: border-box;
        }

        .rcw-fit-section *,
        .rcw-fit-section *::before,
        .rcw-fit-section *::after {
          box-sizing: border-box;
        }

        .rcw-fit-container {
          max-width: 1120px;
          margin: 0 auto;
        }

        .rcw-fit-section h2 {
          font-size: clamp(26px, 3.8vw, 38px);
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin: 0 0 14px;
          color: var(--fit-ink);
        }

        .rcw-fit-intro {
          max-width: 680px;
          font-size: 18px;
          line-height: 1.65;
          color: var(--fit-muted);
          margin: 0;
        }

        .rcw-fit-layout {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 24px;
          margin-top: 32px;
        }

        .rcw-fit-tabs {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .rcw-fit-tab {
          display: flex;
          gap: 12px;
          align-items: center;
          text-align: left;
          width: 100%;
          border: 1px solid var(--fit-line);
          background: var(--fit-bg);
          color: var(--fit-ink);
          border-radius: 14px;
          padding: 14px 16px;
          font-family: inherit;
          font-size: 16px;
          font-weight: 600;
          line-height: 1.3;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .rcw-fit-tab:hover {
          border-color: var(--fit-blue);
        }

        .rcw-fit-tab-number {
          font-size: 20px;
          font-weight: 800;
          color: #204ecf;
       
        }

        .rcw-fit-tab.active {
          border: 2px solid var(--fit-blue);
          background: var(--fit-soft);
          color: var(--fit-blue);
          box-shadow: 5px 5px 0 var(--fit-blue);
        }

        .rcw-fit-panel {
          border: 1px solid var(--fit-line);
          border-radius: 22px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          animation: rcwFitFade 0.35s ease;
        }

        @keyframes rcwFitFade {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rcw-fit-challenge-tag {
          align-self: flex-start;
          border: 1px solid var(--fit-blue);
          color: var(--fit-blue);
          border-radius: 999px;
          padding: 3px 14px;
          font-size: 13px;
          font-weight: 600;
          margin: 0;
        }

        .rcw-fit-title {
           font-size: 28px;
          font-weight: 800;
          line-height: 1.1;
          color: #204ecf;
       text-transform: capitalize;
          margin: 0;
        }

        .rcw-fit-box {
          border: 1.5px solid var(--fit-blue);
          border-radius: 16px;
          padding: 18px 20px;
        }

        .rcw-fit-box small {
          display: block;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.07em;
          color: var(--fit-blue);
          margin-bottom: 4px;
        }

        .rcw-fit-box p {
          margin: 0;
          color: var(--fit-ink);
          font-size: 18px;
          line-height: 1.6;
        }

        .rcw-fit-box.filled {
          background: var(--fit-blue);
        }

        .rcw-fit-box.filled small,
        .rcw-fit-box.filled p {
          color: #ffffff;
        }

        .rcw-fit-arrow {
          align-self: center;
          display: grid;
          place-items: center;
          width: 40px;
          height: 40px;
          border: 1.5px solid var(--fit-blue);
          border-radius: 50%;
          color: var(--fit-blue);
          background: var(--fit-bg);
          animation: rcwFitArrow 1.6s ease-in-out infinite;
        }

        .rcw-fit-arrow svg {
          display: block;
        }

        @keyframes rcwFitArrow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(4px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .rcw-fit-arrow { animation: none; }
        }

        @media (max-width: 820px) {
          .rcw-fit-layout {
            grid-template-columns: 1fr;
          }

          .rcw-fit-tabs {
            flex-direction: row;
            overflow-x: auto;
            padding: 0 6px 12px 0;
          }

          .rcw-fit-tab {
            flex: none;
            width: auto;
            white-space: nowrap;
          }

          .rcw-fit-tab.active {
            box-shadow: none;
          }

          .rcw-fit-panel {
            padding: 22px;
          }
        }

        @media (max-width: 480px) {
          .rcw-fit-section {
            padding: 50px 16px;
          }

          .rcw-fit-section h2 {
            font-size: 27px;
          }

          .rcw-fit-intro {
            font-size: 16px;
          }

          .rcw-fit-box p {
            font-size: 16px;
          }
        }
      `}</style>

      <section className="rcw-fit-section">
        <div className="container">
          <div className="sectionHeading text-center mb-5">
            {section.title && <h2>{section.title}</h2>}
            {section.description && (
              <p dangerouslySetInnerHTML={{ __html: section.description }} />
            )}
          </div>

          <div className="rcw-fit-layout">
            {/* Tabs */}
            <div className="rcw-fit-tabs">
              {challenges.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  className={`rcw-fit-tab ${safeIndex === index ? "active" : ""}`}
                  onClick={() => setActiveTab(index)}
                  aria-pressed={safeIndex === index}
                >
                  <span className="rcw-fit-tab-number">{pad(index + 1)}</span>
                  {item.title}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="rcw-fit-panel" key={safeIndex}>
              <span className="rcw-fit-challenge-tag">
                {challengeLabel} {pad(safeIndex + 1)}
              </span>

              <h3 className="rcw-fit-title">{activeContent.title}</h3>

              {activeContent.solution && (
                <div className="rcw-fit-box">
                  <small>{solutionLabel}</small>
                  <p>{activeContent.solution}</p>
                </div>
              )}

              {activeContent.solution && activeContent.benefit && (
                <div className="rcw-fit-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 4v15" />
                    <path d="m6 13 6 6 6-6" />
                  </svg>
                </div>
              )}

              {activeContent.benefit && (
                <div className="rcw-fit-box filled">
                  <small>{benefitLabel}</small>
                  <p>{activeContent.benefit}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyCitadelRightFit;