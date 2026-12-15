import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const dict = {
  sq: {
    pageTitle: 'Të dhënat e dokumentit',
    backLabel: 'Kthehu',
    openDocument: 'HAP DOKUMENTIN',
    fields: {
      holderLine1: 'Emër Mbiemër / Name',
      holderLine2: 'Surname:',
      visaType: 'Tipi i vizës / Visa Type:',
      serial: 'Nr. Serial / Serial No.:',
      office: 'Institucioni / Institution:',
    },
    statusHeading: 'Statusi i vizës',
  },
  en: {
    pageTitle: 'Të dhënat e dokumentit',
    backLabel: 'Back',
    openDocument: 'HAP DOKUMENTIN',
    fields: {
      holderLine1: 'Emër Mbiemër / Name',
      holderLine2: 'Surname:',
      visaType: 'Tipi i vizës / Visa Type:',
      serial: 'Nr. Serial / Serial No.:',
      office: 'Institucioni / Institution:',
    },
    statusHeading: 'Statusi i vizës',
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
