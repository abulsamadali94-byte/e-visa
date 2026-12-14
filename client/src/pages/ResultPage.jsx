import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { fetchVisa } from '../lib/api.js';
import { useLang } from '../i18n.jsx';
import QrDemo from '../components/QrDemo.jsx';

export default function ResultPage() {
  const { serial } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const [record, setRecord] = useState(location.state?.record ?? null);
  const [error, setError] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (record && record.serial === serial) return undefined;
    let cancelled = false;
    fetchVisa(serial)
      .then((r) => { if (!cancelled) { setRecord(r); setError(null); } })
      .catch((e) => { if (!cancelled) setError(e.code === 'not_found' ? 'notFound' : 'serverError'); });
    return () => { cancelled = true; };
  }, [serial]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!showPreview) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShowPreview(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showPreview]);

  const office = record ? (record.office?.[lang] || record.office?.en || record.office?.sq || '') : '';
  const rows = record
    ? [
        { label: t.fields.holder, value: record.holder },
        { label: t.fields.visaType, value: record.visaType },
        { label: t.fields.serial, value: record.serial },
        { label: t.fields.office, value: office },
      ]
    : [];

  return (
    <main className="doc-page">
      <div className="demo-ribbon" aria-label="Demo notice">DEMO</div>

      <header className="doc-header">
        <button type="button" className="back-btn" onClick={() => navigate('/')} aria-label={t.backLabel}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <h1 className="doc-title">{t.pageTitle}</h1>
        <div className="header-spacer" aria-hidden="true"></div>
      </header>

      <div className="doc-content">
        <QrDemo />

        <button type="button" className="primary-btn" onClick={() => setShowPreview(true)} disabled={!record}>
          {t.openDocument}
        </button>

        <p className="demo-inline-note">DEMO — NOT AN OFFICIAL DOCUMENT</p>

        {error && <p className="inline-error" role="alert" style={{marginTop:12, fontSize:13, color:'#8a3a32'}}>{t[error] || 'Error'}</p>}
        {!record && !error && <p style={{marginTop:12, fontSize:13, color:'#666', textAlign:'center'}}>Loading...</p>}

        {record && (
          <>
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
          </>
        )}
      </div>

      {showPreview && record && (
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
