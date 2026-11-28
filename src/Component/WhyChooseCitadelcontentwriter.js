import React from "react";

/*
  Data comes from services.json â†’ service.WhyChooseCitadel
  Usage in the service page (sectionMap):
    WhyChooseCitadel: <WhyChooseCitadel data={currentService?.WhyChooseCitadel} />

  JSON shape:
    "WhyChooseCitadel": {
      "title": "...",
      "description": "... (HTML links allowed)",
      "items": [
        { "title": "...", "description": "... (HTML allowed)", "icon": "<svg ...>...</svg>" }
      ]
    }
*/

const WhyChooseCitadel = ({ data }) => {
  // accept either the section object or the whole service object
  const section = data?.items ? data : data?.WhyChooseCitadel;
  const items = section?.items || [];

  if (!items.length) return null;

  return (
    <>
      <style>{`
        .why-citadel-section {
          padding: 65px 20px;
          background: #efefef;
          color: #0d1330;
          font-family: inherit;
          width: 100%;
          box-sizing: border-box;
        }

        .why-citadel-section *,
        .why-citadel-section *::before,
        .why-citadel-section *::after {
          box-sizing: border-box;
        }

        .why-citadel-container {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
        }

        .why-citadel-section h2 {
          font-size: clamp(26px, 3.8vw, 38px);
          line-height: 1.2;
          letter-spacing: -0.5px;
          color: #0d1330;
          margin: 0 0 14px;
        }

        .why-citadel-lead {
     
         
          line-height: 1.7;
          color: #55607f;
          margin: 0 0 32px;
        }

        .why-citadel-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .why-citadel-card {
          padding: 26px;
          border: 1px solid #c9d3f3;
          border-radius: 18px;
          background: #ffffff;
          transition: transform 0.25s ease,
                      border-color 0.25s ease,
                      box-shadow 0.25s ease;
        }

        .why-citadel-card:hover {
          transform: translateY(-4px);
          border-color: #204ecf;
          box-shadow: 0 12px 28px rgba(32, 78, 207, 0.09);
        }

        .why-citadel-icon {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #204ecf;
          background: #f3f6ff;
          border: 1px solid #c9d3f3;
          border-radius: 14px;
          margin-bottom: 20px;
        }

        .why-citadel-icon svg {
          width: 29px;
          height: 29px;
        }

        .why-citadel-card h3 {
          font-size: 21px;
          text-transform: capitalize;
          line-height: 1.3;
          font-weight: 700;
          color: #000;
          margin: 0 0 10px;
        }

        .why-citadel-card p {
          font-size: 15px;
          line-height: 1.75;
          color: #55607f;
          margin: 0;
        }

        .why-citadel-section a {
          color: #204ecf;
          text-decoration: underline;
        }

        @media (max-width: 650px) {
          .why-citadel-section {
            padding: 45px 16px;
          }

          .why-citadel-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .why-citadel-card {
            padding: 22px;
          }

          .why-citadel-card h3 {
            font-size: 19px;
          }

          .why-citadel-lead {
            font-size: 15px;
          }
        }
      `}</style>

      <section className="why-citadel-section">
        <div className="container">
          <div className="sectionHeading text-center mb-5">
            {section.title && <h2>{section.title}</h2>}

            {section.description && (
              <p
                className="why-citadel-lead"
                dangerouslySetInnerHTML={{ __html: section.description }}
              />
            )}
          </div>

          <div className="why-citadel-grid">
            {items.map((item, index) => (
              <div className="why-citadel-card" key={index}>
                {item.icon && (
                  <div
                    className="why-citadel-icon"
                    dangerouslySetInnerHTML={{ __html: item.icon }}
                  />
                )}

                {item.title && <h3>{item.title}</h3>}

                {item.description && (
                  <p dangerouslySetInnerHTML={{ __html: item.description }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseCitadel;