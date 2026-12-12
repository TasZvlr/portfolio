import { ArrowUpRight, CheckCircle2, Clock3, Code2 } from 'lucide-react';
import { projects } from '../data/projects';
import type { Language, Translations } from '../i18n/translations';
import { resolveLabel, resolveText } from '../i18n/translations';

interface ProjectsSectionProps {
  lang: Language;
  t: Translations;
}

export function ProjectsSection({ lang, t }: ProjectsSectionProps) {
  return (
    <section id="projetos" className="section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{t.projects.eyebrow}</p>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-subtitle">{t.projects.subtitle}</p>
        </div>

        <div className="projects-stack">
          {projects.map((project) => (
            <article key={project.id} className="featured-case">
              <div className="case-visual">
                <div className="browser-chrome">
                  <div className="window-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="browser-address">{project.domainLabel}</span>
                </div>
                <div className="case-image-wrap">
                  <img
                    src={project.previewImage.src}
                    alt={resolveText(project.previewImage.alt, lang)}
                    width={project.previewImage.width}
                    height={project.previewImage.height}
                    loading="lazy"
                    decoding="async"
                    className="case-image"
                  />
                </div>
              </div>

              <div className="case-content">
                <div className="case-topline">
                  <span className="case-badge">{t.projects.featuredBadge}</span>
                </div>

                <h3 className="case-title">
                  {project.name} — {resolveText(project.tagline, lang)}
                </h3>
                <p className="case-summary">{resolveText(project.summary, lang)}</p>

                <div className="case-highlights">
                  <p className="case-subheading">{t.projects.highlightsTitle}</p>
                  <ul className="highlight-grid">
                    {project.highlights.map((item) => (
                      <li key={item.id} className="highlight-card">
                        <div className="highlight-title">
                          <CheckCircle2 size={16} aria-hidden="true" />
                          <span>{resolveText(item.category, lang)}</span>
                        </div>
                        <p className="highlight-detail">{resolveText(item.detail, lang)}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="case-tech-block">
                  <p className="case-subheading">{t.projects.stackLabel}</p>
                  <ul className="badge-list">
                    {project.stack.map((tech, idx) => (
                      <li key={`${project.id}-tech-${idx}`} className="tech-pill tech-pill-subtle">
                        {resolveLabel(tech, lang)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="case-actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    aria-label={`${t.projects.liveDemo} — ${project.name} (${t.a11y.externalLinkNote})`}
                  >
                    <span>{t.projects.liveDemo}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    aria-label={`${t.projects.sourceCode} — ${project.name} (${t.a11y.externalLinkNote})`}
                  >
                    <Code2 size={17} aria-hidden="true" />
                    <span>{t.projects.sourceCode}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}

          <aside className="next-project-card" aria-label={t.projects.nextProjectTitle}>
            <div className="next-project-icon" aria-hidden="true">
              <Clock3 size={20} />
            </div>
            <div className="next-project-body">
              <span className="next-project-badge">{t.projects.nextProjectBadge}</span>
              <h3 className="next-project-title">{t.projects.nextProjectTitle}</h3>
              <p className="next-project-desc">{t.projects.nextProjectDescription}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
