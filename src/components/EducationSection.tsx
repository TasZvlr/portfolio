import { GraduationCap, Rocket } from 'lucide-react';
import { profile } from '../data/profile';
import type { Language, Translations } from '../i18n/translations';
import { resolveText } from '../i18n/translations';

interface EducationSectionProps {
  lang: Language;
  t: Translations;
}

export function EducationSection({ lang, t }: EducationSectionProps) {
  return (
    <section id="formacao" className="section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{t.education.eyebrow}</p>
          <h2 className="section-title">{t.education.title}</h2>
          <p className="section-subtitle">{t.education.subtitle}</p>
        </div>

        <ol className="timeline">
          {profile.timeline.map((entry) => {
            const Icon = entry.kind === 'project' ? Rocket : GraduationCap;
            return (
              <li key={entry.id} className="timeline-item">
                <div className="timeline-marker" aria-hidden="true">
                  <Icon size={17} />
                </div>
                <article className="timeline-card">
                  <div className="timeline-meta">
                    <span className="timeline-period">{resolveText(entry.period, lang)}</span>
                    <span className="timeline-badge">{resolveText(entry.badge, lang)}</span>
                  </div>
                  <h3 className="timeline-title">{resolveText(entry.title, lang)}</h3>
                  <p className="timeline-org">{resolveText(entry.organization, lang)}</p>
                  <p className="timeline-desc">{resolveText(entry.description, lang)}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
