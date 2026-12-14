import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const dict = {
  sq: {
    demoBanner: 'DEMO — JO DOKUMENT ZYRTAR / NOT AN OFFICIAL DOCUMENT',
    pageTitle: 'Të dhënat e dokumentit',
    backLabel: 'Kthehu',
    openDocument: 'HAP DOKUMENTIN',
    closePreview: 'Mbyll',
    previewTitle: 'Dokument shembull (demo)',
    previewNote: 'Ky është një pamje demonstrative. Nuk është dokument real dhe nuk ka vlerë verifikimi.',
    previewName: 'Emri',
    previewType: 'Tipi i vizës',
    previewSerial: 'Nr. serial',
    previewInstitution: 'Institucioni',
    previewStatus: 'Statusi',
    fields: {
      holder: 'Emër Mbiemër / Name Surname:',
      visaType: 'Tipi i vizës / Visa Type:',
      serial: 'Nr. Serial / Serial No.:',
      office: 'Institucioni / Institution:',
    },
    statusHeading: 'Statusi i vizës',
    statusValue: 'DEMO — JO ZYRTAR',
    statusNote: 'Vetëm për demonstrim. Nuk është verifikim real.',
    sampleDoc: 'Shembull dokumenti',
  },
  en: {
    demoBanner: 'DEMO — NOT AN OFFICIAL DOCUMENT',
    pageTitle: 'Të dhënat e dokumentit',
    backLabel: 'Back',
    openDocument: 'HAP DOKUMENTIN',
    closePreview: 'Close',
    previewTitle: 'Sample document (demo)',
    previewNote: 'This is a demonstration preview. It is not a real document and has no verification value.',
    previewName: 'Name',
    previewType: 'Visa type',
    previewSerial: 'Serial no.',
    previewInstitution: 'Institution',
    previewStatus: 'Status',
    fields: {
      holder: 'Emër Mbiemër / Name Surname:',
      visaType: 'Tipi i vizës / Visa Type:',
      serial: 'Nr. Serial / Serial No.:',
      office: 'Institucioni / Institution:',
    },
    statusHeading: 'Statusi i vizës',
    statusValue: 'DEMO — NOT OFFICIAL',
    statusNote: 'For demonstration only. Not a real verification.',
    sampleDoc: 'Sample document',
  },
};

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') || 'sq'; } catch { return 'sq'; }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch { /* storage unavailable */ }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: dict[lang] }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
