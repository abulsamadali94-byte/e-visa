import { useEffect, useRef } from "react";
import QRCode from "qrcode";
import { documentConfig } from "../lib/documentConfig.js";

export default function QrCode() {
  const canvasRef = useRef(null);
  const documentUrl = `${window.location.origin}/${encodeURIComponent(documentConfig.numberOfVisa)}`;

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, documentUrl, {
      width: 660,
      margin: 2,
      color: { dark: "#1f1f1f", light: "#ffffff" },
      errorCorrectionLevel: "M",
    }).catch(() => {
      // keep the area clean if rendering fails
    });
  }, [documentUrl]);

  return (
    <div className="qr-wrap">
      <a className="qr-link" href={documentUrl} aria-label="Open document page">
        <canvas ref={canvasRef} className="qr-canvas" aria-label="QR code linking to the document page" />
      </a>
    </div>
  );
}

export function getDocumentUrl() {
  return `${window.location.origin}/${encodeURIComponent(documentConfig.numberOfVisa)}`;
}
