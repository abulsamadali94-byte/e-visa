import QrCode, { getDocumentUrl } from "../components/QrCode.jsx";
import { useLang } from "../i18n.jsx";
import { documentConfig } from "../lib/documentConfig.js";

export default function Home() {
  const { t } = useLang();
  const documentUrl = getDocumentUrl();
  const { fullName, visaType, serialNumber, institution, statusLabel, statusValue } = documentConfig;

  const rows = [
    { label: t.fields.visaType, value: visaType },
    { label: t.fields.serial, value: serialNumber },
    { label: t.fields.office, value: institution, nowrap: true, compact: true, inline: true },
  ];

  return (
    <main className="doc-page">
      <header className="doc-header">
        <button
          type="button"
          className="back-btn"
          aria-label={t.backLabel}
          onClick={() => {
            if (window.history.length > 1) window.history.back();
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <h1 className="doc-title">{t.pageTitle}</h1>
        <div className="header-spacer" aria-hidden="true"></div>
      </header>

      <div className="doc-content">
        <QrCode />

        <a className="primary-btn" href={documentUrl}>
          {t.openDocument}
        </a>

        <section className="info-section" aria-label={t.pageTitle}>
          <div className="info-row info-row-holder">
            <div className="info-label info-label-holder">
              <span className="holder-line">{t.fields.holderLine1}</span>
              <span className="holder-line">{t.fields.holderLine2}</span>
            </div>
            <div className="info-value info-value-holder">{fullName}</div>
          </div>
          {rows.map((row) => (
            <div className={`info-row${row.stacked ? " info-row-stacked" : ""}${row.inline ? " info-row-inline" : ""}`} key={row.label}>
              <div className="info-label">{row.label}</div>
              <div className={`info-value${row.nowrap ? " info-value-nowrap" : ""}${row.compact ? " info-value-compact" : ""}`}>{row.value}</div>
            </div>
          ))}
        </section>

        <section className="status-section" aria-label={statusLabel}>
          <p className="status-heading">{statusLabel}</p>
          <p className="status-value">{statusValue}</p>
          <div className="status-indicator">
            <span className="status-icon" aria-hidden="true">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" fill="#34A853" />
                <path d="M7 12.2l3.1 3.1L17.2 8.4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
