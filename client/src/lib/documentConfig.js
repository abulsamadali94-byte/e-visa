export const documentConfig = {
  // Configurable document fields
  numberOfVisa: "ALB10026998",
  fullName: "Mahmoud ibrahim Mohamed sharafeldin",
  visaType: "D",
  serialNumber: "AL0040772e",
  institution: "Ministria per Evropën dhe Punët e Jashtme",
  statusLabel: "Statusi i vizës",
  statusValue: "E vlefshme",
};

// Safe mapping from document number to an existing PDF in /public/documents.
// Do NOT build file paths directly from URL input.
export const documentPdfMap = {
  ALB10026998: "/documents/sample-document.pdf",
};

export function getDocumentPdf(numberOfVisa) {
  if (!numberOfVisa) return null;
  const key = String(numberOfVisa).trim();
  return Object.prototype.hasOwnProperty.call(documentPdfMap, key) ? documentPdfMap[key] : null;
}
