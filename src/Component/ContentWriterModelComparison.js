import React from "react";

/*
  Data comes from services.json → service.ContentModelComparison
  Usage in the service page (sectionMap):
    ContentModelComparison: <ContentModelComparison data={currentService?.ContentModelComparison} />

  Works with any number of columns (3, 4, 5 ...):
  - "headers" decides how many columns there are
  - every row in "rows" should have the same number of cells as "headers"
  - the highlighted (Citadel) column is the last one by default,
    or set "highlightColumn" (0-based index) in JSON
*/

const ContentModelComparison = ({ data }) => {
  // accept either the section object or the whole service object
  const section = data?.rows ? data : data?.ContentModelComparison;
  const headers = section?.headers || [];
  const rows = section?.rows || [];

  if (!headers.length || !rows.length) return null;

  const cols = headers.length;
  const highlight =
    Number.isInteger(section.highlightColumn) && section.highlightColumn < cols
      ? section.highlightColumn
      : cols - 1;

  // table gets wider only when there are many columns
  const minWidth = cols <= 3 ? 0 : cols * 175;

  return (
    <>
      <style>{`
        .content-model-table-wrap,
        .content-model-table-wrap * { box-sizing: border-box; }

        .content-model-table-wrap {
          width: 100%;
          overflow-x: auto;
          border-radius: 22px;
          box-shadow: 0 15px 45px rgba(13, 25, 51, 0.08);
          border: 1px solid #e4eaf3;
          -webkit-overflow-scrolling: touch;
        }

        .content-model-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          text-align: left;
          background: #ffffff;
          font-size: 15px;
          table-layout: fixed;
        }

        /* first column a little wider, others share the rest equally */
        .content-model-table col.cm-first { width: var(--cm-first, 22%); }

        .content-model-table thead th {
          background: #0b1e3b;
          color: #ffffff;
          padding: 21px 18px;
          font-size: 15px;
          font-weight: 700;
          border-right: 1px solid rgba(255,255,255,0.12);
          vertical-align: middle;
        }

        .content-model-table thead th.cm-hl {
          background: #204ecf;
        }

        .content-model-table thead th:last-child { border-right: 0; }

        .content-model-table tbody td {
          padding: 23px 18px;
          color: #17243e;
          line-height: 1.65;
          border-bottom: 1px solid #e2e9f3;
          border-right: 1px solid #e2e9f3;
          vertical-align: middle;
          background: #ffffff;
          overflow-wrap: break-word;
        }

        .content-model-table tbody td:first-child {
          font-weight: 700;
          color: #182640;
          font-size: 15px;
        }

        .content-model-table tbody td.cm-hl {
          background: #e9eeff;
          color: #1648d8;
          font-weight: 500;
        }

        .content-model-table tbody td:last-child { border-right: 0; }
        .content-model-table tbody tr:last-child td { border-bottom: 0; }

        .content-model-table thead th:first-child { border-top-left-radius: 20px; }
        .content-model-table thead th:last-child { border-top-right-radius: 20px; }
        .content-model-table tbody tr:last-child td:first-child { border-bottom-left-radius: 20px; }
        .content-model-table tbody tr:last-child td:last-child { border-bottom-right-radius: 20px; }

        /* 3 columns: roomier cells */
        .content-model-table.cm-cols-3 { font-size: 16px; }
        .content-model-table.cm-cols-3 tbody td,
        .content-model-table.cm-cols-3 thead th { padding-left: 26px; padding-right: 26px; }

        /* 5+ columns: a bit tighter */
        .content-model-table.cm-cols-many { font-size: 14.5px; }
        .content-model-table.cm-cols-many tbody td,
        .content-model-table.cm-cols-many thead th { padding-left: 15px; padding-right: 15px; }

        /* ===== Mobile: every row becomes a card, works for any column count ===== */
        @media (max-width: 768px) {
          .content-model-table-wrap {
            overflow: visible;
            border: 0;
            box-shadow: none;
            border-radius: 0;
          }

          .content-model-table {
            min-width: 0 !important;
            font-size: 14px;
            background: transparent;
          }

          .content-model-table thead,
          .content-model-table colgroup { display: none; }

          .content-model-table,
          .content-model-table tbody,
          .content-model-table tr,
          .content-model-table td { display: block; width: 100%; }

          .content-model-table tbody tr {
            margin-bottom: 16px;
            border: 1px solid #e4eaf3;
            border-radius: 18px;
            overflow: hidden;
            background: #ffffff;
            box-shadow: 0 10px 30px rgba(13, 25, 51, 0.06);
          }

          .content-model-table tbody tr:last-child { margin-bottom: 0; }

          .content-model-table tbody td,
          .content-model-table.cm-cols-3 tbody td,
          .content-model-table.cm-cols-many tbody td {
            display: flex;
            justify-content: space-between;
            gap: 14px;
            padding: 13px 16px;
            border-right: 0;
            border-bottom: 1px solid #e2e9f3;
            border-radius: 0 !important;
            text-align: right;
            min-width: 0;
          }

          .content-model-table tbody td::before {
            content: attr(data-label);
            flex: 0 0 42%;
            text-align: left;
            font-weight: 700;
            color: #55607f;
          }

          /* row title */
          .content-model-table tbody td:first-child {
            display: block;
            background: #0b1e3b;
            color: #ffffff;
            text-align: left;
            font-size: 15px;
          }

          .content-model-table tbody td:first-child::before { content: none; }

          .content-model-table tbody td.cm-hl::before { color: #204ecf; }

          .content-model-table tbody tr td:last-child { border-bottom: 0; }
        }
      `}</style>

      <section className="comparison-section">
        <div className="container">
          <div className="sectionHeading text-center mb-5">
            {section.title && <h2>{section.title}</h2>}
            {section.description && (
              <p dangerouslySetInnerHTML={{ __html: section.description }} />
            )}
          </div>

          <div className="content-model-table-wrap">
            <table
              className={`content-model-table cm-cols-${cols <= 3 ? 3 : cols === 4 ? 4 : "many"}`}
              style={{
                minWidth: minWidth ? `${minWidth}px` : undefined,
                "--cm-first": cols <= 3 ? "28%" : cols === 4 ? "22%" : "18%",
              }}
            >
              <colgroup>
                <col className="cm-first" />
                {headers.slice(1).map((_, i) => (
                  <col key={i} />
                ))}
              </colgroup>

              <thead>
                <tr>
                  {headers.map((head, i) => (
                    <th key={i} className={i === highlight ? "cm-hl" : undefined}>
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {headers.map((head, cellIndex) => (
                      <td
                        key={cellIndex}
                        data-label={head}
                        className={cellIndex === highlight ? "cm-hl" : undefined}
                      >
                        {row[cellIndex] ?? ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContentModelComparison;