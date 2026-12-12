import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import type { Language, Translations } from '../i18n/translations';
import { resolveText } from '../i18n/translations';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroProps {
  lang: Language;
  t: Translations;
}

export function Hero({ lang, t }: HeroProps) {
  return (
    <section id="sobre" className="hero-section">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{t.hero.availabilityBadge}</span>
          </div>

          <h1 className="hero-title">{profile.name}</h1>
          <p className="hero-role">{t.hero.roleHeadline}</p>
          <p className="hero-summary">{t.hero.summary}</p>

          <ul className="badge-list" aria-label={t.stack.eyebrow}>
            {profile.heroBadges.map((badge) => (
              <li key={badge} className="tech-pill">
                {badge}
              </li>
            ))}
          </ul>

          <div className="hero-actions">
            <a href="#projetos" className="btn btn-primary">
              <span>{t.hero.primaryCta}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contato" className="btn btn-secondary">
              <Mail size={17} aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </a>

            <div className="hero-social">
              <a
                href={profile.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label={`${t.hero.githubAria} (${t.a11y.externalLinkNote})`}
              >
                <GitHubIcon width={20} height={20} />
              </a>
              <a
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label={`${t.hero.linkedinAria} (${t.a11y.externalLinkNote})`}
              >
                <LinkedInIcon width={20} height={20} />
              </a>
            </div>
          </div>
        </div>

        <aside className="profile-card" aria-label={profile.name}>
          <div className="profile-card-bar">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="profile-file-label">{t.hero.cardHeader}</span>
          </div>

          <div className="profile-card-body">
            <div className="portrait-frame">
              <img
                src={profile.photo.src}
                alt={t.a11y.profilePhotoAlt}
                width={profile.photo.width}
                height={profile.photo.height}
                fetchPriority="high"
                decoding="async"
                className="portrait-img"
              />
            </div>

            <div className="profile-meta">
              <div className="meta-row">
                <span className="meta-key">{t.hero.cardLocationLabel}</span>
                <span className="meta-value">
                  <MapPin size={14} aria-hidden="true" />
                  {resolveText(profile.location, lang)}
                </span>
              </div>
              <div className="meta-row">
                <span className="meta-key">{t.hero.cardModesLabel}</span>
                <span className="meta-value">{resolveText(profile.workModes, lang)}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">{t.hero.cardTargetLabel}</span>
                <span className="meta-value meta-accent">{t.hero.cardStatus}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
