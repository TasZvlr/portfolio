import { Layout, Server, ShieldCheck } from 'lucide-react';
import { profile } from '../data/profile';
import type { Language, Translations } from '../i18n/translations';
import { resolveLabel, resolveText } from '../i18n/translations';

interface StackSectionProps {
  lang: Language;
  t: Translations;
}

const categoryIcons = {
  backend: Server,
  frontend: Layout,
  engineering: ShieldCheck
} as const;

export function StackSection({ lang, t }: StackSectionProps) {
  return (
    <section id="stack" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{t.stack.eyebrow}</p>
          <h2 className="section-title">{t.stack.title}</h2>
          <p className="section-subtitle">{t.stack.subtitle}</p>
        </div>

        <div className="stack-grid">
          {profile.stackCategories.map((category) => {
            const Icon = categoryIcons[category.id];
            return (
              <article key={category.id} className="stack-card">
                <div className="stack-card-head">
                  <div className="stack-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="stack-card-title">{resolveText(category.title, lang)}</h3>
                </div>
                <p className="stack-card-desc">{resolveText(category.description, lang)}</p>
                <ul className="badge-list">
                  {category.items.map((item, idx) => (
                    <li key={`${category.id}-${idx}`} className="tech-pill">
                      {resolveLabel(item, lang)}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
