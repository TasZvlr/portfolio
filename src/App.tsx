import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { StackSection } from './components/StackSection';
import {
  getStoredLanguage,
  HTML_LANG_MAP,
  LANGUAGE_STORAGE_KEY,
  translations,
  type Language
} from './i18n/translations';

export function App() {
  const [lang, setLang] = useState<Language>(() => getStoredLanguage());
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = HTML_LANG_MAP[lang];
    document.title = t.meta.title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t.meta.description);
    }

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access failures in restricted environments
    }
  }, [lang, t.meta.description, t.meta.title]);

  return (
    <div id="topo" className="app-shell">
      <a href="#main-content" className="skip-link">
        {t.a11y.skipToContent}
      </a>

      <Navbar lang={lang} t={t} onChangeLang={setLang} />

      <main id="main-content">
        <Hero lang={lang} t={t} />
        <ProjectsSection lang={lang} t={t} />
        <StackSection lang={lang} t={t} />
        <EducationSection lang={lang} t={t} />
        <ContactSection lang={lang} t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}

export default App;
