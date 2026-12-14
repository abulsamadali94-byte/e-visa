import { useEffect, useState } from 'react';
import QrDemo from '../components/QrDemo.jsx';
import { useLang } from '../i18n.jsx';

// Fictional demo record (no real verification).
const DEMO_RECORD = {
  holder: 'Mahmoud ibrahim Mohamed sharafeldin',
  visaType: 'Pune (employment visa)',
  serial: '10026998',
  office: {
    sq: 'Ambasada e Republikës së Shqipërisë në Kajro',
    en: 'Embassy of the Republic of Albania in Cairo',
  },
};

export default function CheckPage() {
  const { t, lang } = useLang();
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (!showPreview) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShowPreview(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showPreview]);

  const record = DEMO_RECORD;
  const office = record.office?.[lang] || record.office?.en || '';
  const rows = [
    { label: t.fields.holder, value: record.holder },
    { label: t.fields.visaType, value: record.visaType },
    { label: t.fields.serial, value: record.serial },
    { label: t.fields.office, value: office },
  ];

  return (
    <main className="doc-page">
      <div className="demo-ribbon" aria-label="Demo notice">DEMO</div>

      <header className="doc-header">
        <button type="button" className="back-btn" aria-label={t.backLabel} onClick={() => { if (window.history.length > 1) window.history.back(); }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <h1 className="doc-title">{t.pageTitle}</h1>
        <div className="header-spacer" aria-hidden="true"></div>
      </header>

      <div className="doc-content">
        <QrDemo />

        <button type="button" className="primary-btn" onClick={() => setShowPreview(true)}>
          {t.openDocument}
        </button>

        <p className="demo-inline-note">DEMO — NOT AN OFFICIAL DOCUMENT</p>

        <section className="info-section" aria-label={t.pageTitle}>
          {rows.map((row) => (
            <div className="info-row" key={row.label}>
              <div className="info-label">{row.label}</div>
              <div className="info-value">{row.value}</div>
            </div>
          ))}
        </section>

        <section className="status-section" aria-label={t.statusHeading}>
          <p className="status-heading">{t.statusHeading}</p>
          <div className="status-indicator">
            <span className="status-icon" aria-hidden="true">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" fill="#56A85E" />
                <path d="M7 12.2l3.1 3.1L17.2 8.4" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
          <p className="status-note">{t.statusNote}</p>
        </section>
      </div>

      {showPreview && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={t.previewTitle} onClick={(e) => { if (e.target === e.currentTarget) setShowPreview(false); }}>
          <div className="modal-card">
            <div className="modal-top">
              <div>
                <p className="modal-kicker">{t.sampleDoc}</p>
                <h2 className="modal-title">{t.previewTitle}</h2>
              </div>
              <button type="button" className="modal-close" onClick={() => setShowPreview(false)} aria-label={t.closePreview}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
              </button>
            </div>
            <div className="modal-demo-pill">DEMO — NOT AN OFFICIAL DOCUMENT</div>
            <div className="modal-body">
              <div className="modal-row"><span className="modal-label">{t.previewName}</span><span className="modal-value">{record.holder}</span></div>
              <div className="modal-row"><span className="modal-label">{t.previewType}</span><span className="modal-value">{record.visaType}</span></div>
              <div className="modal-row"><span className="modal-label">{t.previewSerial}</span><span className="modal-value">{record.serial}</span></div>
              <div className="modal-row"><span className="modal-label">{t.previewInstitution}</span><span className="modal-value">{office}</span></div>
              <div className="modal-row"><span className="modal-label">{t.previewStatus}</span><span className="modal-value status-demo-value">{t.statusValue}</span></div>
            </div>
            <p className="modal-note">{t.previewNote}</p>
          </div>
        </div>
      )}
    </main>
  );
}
