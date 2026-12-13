import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { copy } from './data/copy';

const LangContext = createContext(null);

function readLang() {
  try {
    return localStorage.getItem('wedding-lang') === 'es' ? 'es' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readLang);

  useEffect(() => {
    const text = copy[lang];
    try {
      localStorage.setItem('wedding-lang', lang);
    } catch {
      /* private browsing can block storage; the choice still applies this visit */
    }
    document.documentElement.lang = lang;
    document.title = text.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', text.meta.description);
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      t: copy[lang],
      toggle: () => setLang((current) => (current === 'en' ? 'es' : 'en')),
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}

export function LangToggle({ className = '' }) {
  const { t, toggle } = useLang();

  return (
    <button
      type="button"
      className={`lang-toggle ${className}`.trim()}
      onClick={toggle}
      aria-label={t.lang.switchLabel}
    >
      {t.lang.button}
    </button>
  );
}
