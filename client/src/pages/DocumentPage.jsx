import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { documentConfig, getDocumentPdf } from "../lib/documentConfig.js";

export default function DocumentPage() {
  const { numberOfVisa } = useParams();
  const pdfUrl = useMemo(() => getDocumentPdf(numberOfVisa), [numberOfVisa]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoading(true);
    setFailed(false);
  }, [pdfUrl]);

  const title = "Dokument";

  if (!pdfUrl) {
    return (
      <main className="pdf-page">
        <div className="pdf-topbar">
          <Link className="pdf-back" to="/" aria-label="Back to details">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </Link>
          <div className="pdf-topbar-title">Document not found</div>
          <div className="pdf-topbar-spacer" aria-hidden="true"></div>
        </div>
        <div className="pdf-message">
          <h1 className="pdf-message-title">Document not found</h1>
          <p className="pdf-message-text">
            No document matches <strong>{String(numberOfVisa || "")}</strong>.
          </p>
          <p className="pdf-message-text">Available number: <strong>{documentConfig.numberOfVisa}</strong></p>
          <Link className="pdf-action-link" to="/">Go back</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pdf-page">
      <div className="pdf-topbar">
        <Link className="pdf-back" to="/" aria-label="Back to details">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
        </Link>
        <div className="pdf-topbar-title">{title}</div>
        <a className="pdf-download" href={pdfUrl} download target="_blank" rel="noreferrer">Download</a>
      </div>

      <div className="pdf-meta">
        <span className="pdf-meta-label">Nr. / No.:</span> <span className="pdf-meta-value">{numberOfVisa}</span>
      </div>

      <div className="pdf-viewer-wrap">
        {loading && !failed && (
          <div className="pdf-loading" role="status" aria-live="polite">
            <div className="pdf-spinner" aria-hidden="true"></div>
            <div>Loading document…</div>
          </div>
        )}
        {failed ? (
          <div className="pdf-message pdf-message-inline">
            <h2 className="pdf-message-title">Unable to load document</h2>
            <p className="pdf-message-text">The PDF could not be displayed in this browser.</p>
            <a className="pdf-action-link" href={pdfUrl} target="_blank" rel="noreferrer">Open / download PDF</a>
          </div>
        ) : (
          <iframe
            className="pdf-frame"
            title={`Document ${numberOfVisa}`}
            src={`${pdfUrl}#view=FitH`}
            onLoad={() => setLoading(false)}
            onError={() => { setLoading(false); setFailed(true); }}
          />
        )}
      </div>

      <div className="pdf-mobile-fallback">
        <a className="pdf-action-link pdf-action-link-secondary" href={pdfUrl} target="_blank" rel="noreferrer">Open PDF in new tab</a>
      </div>
    </main>
  );
}
