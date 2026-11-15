
import { useEffect, useState } from "react";

const OFFER_DISMISSED_KEY = "vaHalloweenOfferDismissed";
const OFFER_EXPIRED_KEY = "vaHalloweenOfferExpired";

// Campaign deadline: exactly 3 days from 31 Oct 2026, 3:37 PM IST.
// The same fixed deadline applies to every visitor.
const OFFER_END_AT = new Date("2026-11-04T15:37:00+05:30").getTime();

export default function HalloweenOfferPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [isExpired, setIsExpired] = useState(false);

  const expireOffer = () => {
    setIsExpired(true);
    setIsOpen(false);
    setShowFloatingButton(false);
    try {
      localStorage.setItem(OFFER_EXPIRED_KEY, "true");
    } catch (error) {
      // The fixed campaign deadline still prevents the offer from showing.
    }
  };

  // Closing the automatic popup switches to the floating-button-only state.
  const closePopup = () => {
    try {
      localStorage.setItem(OFFER_DISMISSED_KEY, "true");
    } catch (error) {
      // State still updates for this page if storage is unavailable.
    }
    setIsOpen(false);
    setShowFloatingButton(true);
  };

  // Reopen the same popup without resetting the campaign countdown.
  const reopenPopup = () => {
    if (Date.now() >= OFFER_END_AT) {
      expireOffer();
      return;
    }
    setIsOpen(true);
    setShowFloatingButton(false);
  };

  // First visit: show once after 1.2 seconds. After closing, only show the
  // floating button. The campaign deadline is shared by all visitors because
  // it is a fixed timestamp in the code, not a per-visitor timer.
  useEffect(() => {
    let initialTimer;

    const checkCampaignStatus = () => {
      if (Date.now() >= OFFER_END_AT) {
        expireOffer();
        return false;
      }
      return true;
    };

    if (!checkCampaignStatus()) return;

    let alreadyDismissed = false;
    try {
      alreadyDismissed = localStorage.getItem(OFFER_DISMISSED_KEY) === "true";
      if (localStorage.getItem(OFFER_EXPIRED_KEY) === "true" && Date.now() >= OFFER_END_AT) {
        expireOffer();
        return;
      }
    } catch (error) {
      // Treat unavailable storage as a first visit.
    }

    if (alreadyDismissed) {
      setIsOpen(false);
      setShowFloatingButton(true);
    } else {
      initialTimer = setTimeout(() => {
        if (Date.now() < OFFER_END_AT) {
          setIsOpen(true);
          setShowFloatingButton(false);
        } else {
          expireOffer();
        }
      }, 1200);
    }

    const handleStorage = (event) => {
      if (event.key === OFFER_EXPIRED_KEY && event.newValue === "true") {
        expireOffer();
      }
      if (event.key === OFFER_DISMISSED_KEY && event.newValue === "true") {
        setIsOpen(false);
        setShowFloatingButton(true);
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      if (initialTimer) clearTimeout(initialTimer);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  // Shared countdown: when it reaches zero, both popup and floating button
  // disappear automatically on every page for every visitor.
  useEffect(() => {
    const updateCountdown = () => {
      const difference = OFFER_END_AT - Date.now();

      if (difference <= 0) {
        setTimeLeft(null);
        expireOffer();
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close with Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closePopup();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () =>
      document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const daysRemaining = timeLeft?.days ?? Math.max(0, Math.floor((OFFER_END_AT - Date.now()) / 86400000));

  const countdownItems = timeLeft
    ? [
        ["DAYS", timeLeft.days],
        ["HOURS", timeLeft.hours],
        ["MINUTES", timeLeft.minutes],
        ["SECONDS", timeLeft.seconds],
      ]
    : [];

  if (isExpired || Date.now() >= OFFER_END_AT) return null;

  return (
    <>
      <style>{`

        @import url('https://fonts.googleapis.com/css2?family=Creepster&family=Lexend+Deca:wght@400;500;600;700;800;900&display=swap');

        .va-offer-overlay,
        .va-offer-overlay * {
          box-sizing: border-box;
        }

        .va-offer-overlay {
          position: fixed;
          inset: 0;
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(8, 13, 29, .76);
          backdrop-filter: blur(5px);
          font-family: "Lexend Deca", sans-serif;
        }

        /* MAIN POPUP */

        .va-offer-modal {
          position: relative;
          display: grid;
          grid-template-columns: 54% 46%;
          width: 100%;
          max-width: 850px;
          min-height: 420px;
          overflow: hidden;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 25px 80px rgba(0,0,0,.35);
          animation: vaOfferAppear .3s ease-out;
        }

        /* LEFT SIDE */

        .va-offer-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 30px 28px;
          background: #fff;
        }

        .va-offer-eyebrow {
          margin: 0 0 13px;
          color: #164ee8;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .va-offer-heading {
          margin: 0 0 13px;
          color: #071b43;
          font-size: clamp(30px, 4vw, 42px);
          font-weight: 900;
          line-height: .99;
          letter-spacing: -1.6px;
        }

        .va-offer-heading span {
          display: block;
          margin-top: 4px;
          color: #ff5a13;
          font-size: 1.15em;
        }

        .va-offer-deal {
          margin: 0 0 18px;
          color: #071b43;
          font-size: 20px;
          font-weight: 800;
          line-height: 1.5;
        }

        .va-offer-deal strong {
          color: #ff5a13;
        }

        .va-offer-benefits {
          display: grid;
          gap: 11px;
          margin: 0 0 20px;
          padding: 0;
          list-style: none;
        }

        .va-offer-benefits li {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #243654;
          font-size: 12px;
          line-height: 1.4;
        }

        .va-offer-check {
          display: inline-flex;
          flex: 0 0 18px;
          width: 18px;
          height: 18px;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #243ce4;
          color: #fff;
          font-size: 12px;
          font-weight: 900;
        }

        /* CTA BUTTON */

        .va-offer-cta {
          display: flex;
          min-height: 43px;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px 18px;
          border-radius: 30px;
          background: #ff5b13;
          box-shadow: 0 5px 14px rgba(255,91,19,.22);
          color: #fff;
          font-size: 14px;
          font-weight: 800;
          text-align: center;
          width: max-content;
          text-decoration: none;
          transition: background .2s, transform .2s;
        }

        .va-offer-cta:hover {
          transform: translateY(-2px);
          background: #e94b06;
          color: #fff;
        }

        .va-offer-risk {
          margin: 12px 0 0;
          color: #68758d;
          font-size: 10px;
          text-align: left;
        }

        /* RIGHT SIDE BLUE BACKGROUND */

        .va-offer-visual {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-width: 0;
          overflow: hidden;
          padding: 35px 25px;
          text-align: center;
          background-color: #0648d9;
        }

        /* EXISTING BACKGROUND GRAPHIC */

        .va-offer-visual:before {
          content: "";
          position: absolute;
          inset: 0;
          opacity: .12;
          background-image: url(
            "https://virtualassistant24x7.com/wp-content/uploads/2026/10/image-30-1.webp"
          );
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          pointer-events: none;
        }

       
        /* HALLOWEEN HEADING */

        .va-halloween-heading {
          position: relative;
          z-index: 2;
          margin: 0 0 12px;
          font-family: "Creepster", cursive;
          font-size: clamp(35px, 4.5vw, 49px);
          font-weight: 400;
          line-height: 1.12;
          letter-spacing: .5px;
          text-transform: uppercase;
          color: #fff;
          text-align: center;
        }

        .va-halloween-heading span {
          display: block;
          margin-top: 5px;
          color: #ff681b;
        }

        /* COUNTDOWN SUBTITLE */

        .va-halloween-subtitle {
          position: relative;
          z-index: 2;
          margin: 16px 0 20px;
          color: #fff;
          font-size: 15px;
          font-weight: 800;
          letter-spacing: .5px;
          text-transform: uppercase;
        }
    .va-offer-content:after {
    content: "";
    position: absolute;
    background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAYAAAB5fY51AAAACXBIWXMAAA7EAAAOxAGVKw4bAAAEy2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSfvu78nIGlkPSdXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQnPz4KPHg6eG1wbWV0YSB4bWxuczp4PSdhZG9iZTpuczptZXRhLyc+CjxyZGY6UkRGIHhtbG5zOnJkZj0naHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyc+CgogPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9JycKICB4bWxuczpBdHRyaWI9J2h0dHA6Ly9ucy5hdHRyaWJ1dGlvbi5jb20vYWRzLzEuMC8nPgogIDxBdHRyaWI6QWRzPgogICA8cmRmOlNlcT4KICAgIDxyZGY6bGkgcmRmOnBhcnNlVHlwZT0nUmVzb3VyY2UnPgogICAgIDxBdHRyaWI6Q3JlYXRlZD4yMDI1LTEwLTIyPC9BdHRyaWI6Q3JlYXRlZD4KICAgICA8QXR0cmliOkV4dElkPjJlYjVkMTk3LWI4NDktNDg2My1iMmIxLWQ1YjFmZDIxMDhiYjwvQXR0cmliOkV4dElkPgogICAgIDxBdHRyaWI6RmJJZD41MjUyNjU5MTQxNzk1ODA8L0F0dHJpYjpGYklkPgogICAgIDxBdHRyaWI6VG91Y2hUeXBlPjI8L0F0dHJpYjpUb3VjaFR5cGU+CiAgICA8L3JkZjpsaT4KICAgPC9yZGY6U2VxPgogIDwvQXR0cmliOkFkcz4KIDwvcmRmOkRlc2NyaXB0aW9uPgoKIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PScnCiAgeG1sbnM6ZGM9J2h0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvJz4KICA8ZGM6dGl0bGU+CiAgIDxyZGY6QWx0PgogICAgPHJkZjpsaSB4bWw6bGFuZz0neC1kZWZhdWx0Jz5VbnRpdGxlZCBkZXNpZ24gLSAxPC9yZGY6bGk+CiAgIDwvcmRmOkFsdD4KICA8L2RjOnRpdGxlPgogPC9yZGY6RGVzY3JpcHRpb24+CgogPHJkZjpEZXNjcmlwdGlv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viE8+f/0eYCGrB4H2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLaECygDcEC2hAsoA3BAtoQLKANwQLa+C/pioWax2PGNQAAAABJRU5ErkJggg==);
    width: 100%;
    left: 83%;
    right: 0;
    height: 100%;
    top: -89px;
    display: inline-block;
    animation: wiggle 1.5s ease-in-out infinite;
    background-repeat: no-repeat;
    background-position: left;
    width: 100%;
}
        .va-halloween-subtitle strong {
          color: #ff711e;
        }

        /* WHITE COUNTDOWN BOX */

        .va-countdown {
          position: relative;
          z-index: 2;
          width: 100%;
          padding: 5px;
          border: 2px solid #ff761b;
          border-radius: 12px;
          background: #ffffff;
          box-shadow: 0 5px 18px rgba(0,0,0,.12);
        }

        .va-countdown-timer {
          display: flex;
          width: 100%;
          align-items: center;
        }

        .va-countdown-box {
          flex: 1;
          min-width: 0;
          padding: 13px 2px;
          text-align: center;
          border-right: 1px solid #ff761b;
        }

        .va-countdown-box:last-child {
          border-right: none;
        }

        .va-countdown-box strong {
          display: block;
          color: #0648d9;
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 900;
          line-height: 1.2;
          font-variant-numeric: tabular-nums;
        }

        .va-countdown-box span {
          display: block;
          margin-top: 5px;
          color: #ff681b;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .5px;
        }

        .va-countdown-expired {
          position: relative;
          z-index: 2;
          padding: 15px;
          border-radius: 12px;
          background: #fff;
          color: #0648d9;
          font-weight: 900;
          font-size: 16px;
        }

        /* CLOSE BUTTON */

        .va-offer-close {
          position: absolute;
          top: 10px;
          right: 10px;
          z-index: 5;
          display: flex;
          width: 28px;
          height: 28px;
          align-items: center;
          justify-content: center;
          padding: 0;
          border: 0;
          border-radius: 50%;
          background: rgba(4, 20, 54, .9);
          color: #fff;
          font-size: 21px;
          line-height: 1;
          cursor: pointer;
        }

        /* FLOATING OFFER BUTTON */

        .va-floating-offer {
          position: fixed;
          left: 20px;
          right: auto;
          bottom: 24px;
          z-index: 999998;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 16px;
          border: 2px solid #ff761b;
          border-radius: 10px;
          background: #0648d9;
          color: #fff;
          box-shadow: 0 6px 22px rgba(0,0,0,.25);
          font-family: "Lexend Deca", sans-serif;
          text-align: left;
          cursor: pointer;
          transition: transform .2s ease, background .2s ease;
        }

        .va-floating-offer:hover {
          transform: translateY(-3px);
          background: #053bb5;
        }

        .va-floating-icon {
          font-size: 25px;
          line-height: 1;
        }

        .va-floating-copy strong {
          display: block;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .3px;
        }

        .va-floating-copy small {
          display: block;
          margin-top: 3px;
          color: #fff;
          font-size: 10px;
          font-weight: 500;
        }

        .va-floating-arrow {
          color: #ffad42;
          font-size: 22px;
          font-weight: 900;
        }

        /* ANIMATION */

        @keyframes vaOfferAppear {
          from {
            opacity: 0;
            transform: scale(.97) translateY(8px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        /* MOBILE RESPONSIVE */

        @media (max-width: 600px) {

          .va-offer-overlay {
            padding: 14px;
            overflow-y: auto;
          }

          .va-offer-modal {
            display: flex;
            flex-direction: column;
            max-width: 390px;
            max-height: 94vh;
            overflow-y: auto;
          }

          /* Halloween first */

          .va-offer-visual {
            order: 1;
            min-height: 240px;
            padding: 40px 20px;
            width: 100%;
          }

          /* Offer below */

          .va-offer-content {
            order: 2;
            padding: 28px 23px 22px;
            width: 100%;
          }

          .va-offer-heading {
            font-size: 34px;
          }

          .va-offer-deal {
            font-size: 17px;
          }

          .va-halloween-heading {
            font-size: 39px;
          }

          .va-halloween-subtitle {
            font-size: 13px;
          }

          .va-countdown {
            border-radius: 10px;
            padding: 4px;
          }

          .va-countdown-box {
            padding: 12px 2px;
          }

          .va-countdown-box strong {
            font-size: 21px;
          }

          .va-countdown-box span {
            font-size: 8px;
          }
        }

        @media (max-width: 600px) {
          .va-floating-offer {
            left: 12px;
            right: auto;
            bottom: 15px;
            gap: 8px;
            padding: 10px 13px;
          }

          .va-floating-icon {
            font-size: 22px;
          }

          .va-floating-copy strong {
            font-size: 10px;
          }

          .va-floating-copy small {
            font-size: 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .va-offer-modal {
            animation: none;
          }
        }

      `}</style>

      {showFloatingButton && !isOpen && (
        <button
          type="button"
          className="va-floating-offer"
          onClick={reopenPopup}
          aria-label="Reopen Halloween special offer"
        >
          <span className="va-floating-icon" aria-hidden="true">🎃</span>
          <span className="va-floating-copy">
            <strong>HALLOWEEN OFFER</strong>
            <small>Get 1st Week FREE</small>
          </span>
          <span className="va-floating-arrow" aria-hidden="true">→</span>
        </button>
      )}

      {isOpen && (
      <div
        className="va-offer-overlay"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) closePopup();
        }}
      >
      <div
        className="va-offer-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="va-offer-heading"
      >

        <button
          type="button"
          className="va-offer-close"
          onClick={closePopup}
          aria-label="Close offer"
        >
          ×
        </button>

        {/* LEFT SIDE OFFER */}

        <div className="va-offer-content">

          <p className="va-offer-eyebrow">
            Limited Time Offer
          </p>

          <h2
            className="va-offer-heading"
            id="va-offer-heading"
          >
            Hire Virtual Assistant for
            <span>$5/Hr</span>
          </h2>

          <p className="va-offer-deal">
            1st Week <strong>FREE</strong> for Initial{" "}
            <strong>3 Months</strong>
          </p>

          <ul className="va-offer-benefits">

            <li>
              <span className="va-offer-check">✓</span>
             Flexible & Scalable Support
            </li>

            <li>
              <span className="va-offer-check">✓</span>
         Higher Productivity at Low Costs
            </li>

         

          </ul>

          <a
            className="va-offer-cta"
            href="/contact-us"
          >
            Claim Offer <span>→</span>
          </a>

          <p className="va-offer-risk">
            No long-term contracts. Start risk-free.
          </p>

        </div>

        {/* RIGHT SIDE HALLOWEEN */}

        <div className="va-offer-visual">

          <h2 className="va-halloween-heading">
            Halloween
            <span>Special Offer</span>
          </h2>

          <p className="va-halloween-subtitle">
            OFFER ENDS IN <strong>{daysRemaining} {daysRemaining === 1 ? "DAY" : "DAYS"}</strong>
          </p>

          {timeLeft ? (

            <div className="va-countdown">

              <div className="va-countdown-timer">

                {countdownItems.map(([label, value]) => (

                  <div
                    className="va-countdown-box"
                    key={label}
                  >

                    <strong>
                      {String(value).padStart(2, "0")}
                    </strong>

                    <span>{label}</span>

                  </div>

                ))}

              </div>

            </div>

          ) : (

            <p className="va-countdown-expired">
              Halloween Offer Expired!
            </p>

          )}

        </div>

      </div>
      </div>
      )}
    </>
  );
}