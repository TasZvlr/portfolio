import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { getWhatsAppUrl, profile } from '../data/profile';
import type { Language, Translations } from '../i18n/translations';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './BrandIcons';

interface ContactSectionProps {
  lang: Language;
  t: Translations;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactSection({ lang, t }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const success = await copyTextToClipboard(profile.contact.email);
    if (success) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    }
  };

  const whatsappUrl = getWhatsAppUrl(lang);

  return (
    <section id="contato" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{t.contact.eyebrow}</p>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-subtitle">{t.contact.subtitle}</p>
        </div>

        <div className="availability-strip">
          <MapPin size={17} aria-hidden="true" />
          <span>{t.contact.availabilityBanner}</span>
        </div>

        <div className="contact-grid">
          <article className="contact-card contact-card-featured">
            <div className="contact-card-head">
              <div className="contact-icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="contact-label">{t.contact.emailLabel}</h3>
                <p className="contact-value">{profile.contact.email}</p>
              </div>
            </div>

            <div className="contact-card-actions">
              <a
                href={`mailto:${profile.contact.email}`}
                className="btn btn-primary btn-sm"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{t.contact.sendEmail}</span>
              </a>
              <button
                type="button"
                className={`btn btn-secondary btn-sm ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyEmail}
              >
                {copied ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                <span>{copied ? t.contact.copiedEmail : t.contact.copyEmail}</span>
              </button>
            </div>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? t.a11y.copyEmailSuccess : ''}
            </span>
          </article>

          <article className="contact-card">
            <div className="contact-card-head">
              <div className="contact-icon" aria-hidden="true">
                <WhatsAppIcon width={20} height={20} />
              </div>
              <div>
                <h3 className="contact-label">{t.contact.whatsappLabel}</h3>
                <p className="contact-value">{profile.contact.whatsappDisplay}</p>
              </div>
            </div>
            <div className="contact-card-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                aria-label={`${t.contact.whatsappCta} (${t.a11y.externalLinkNote})`}
              >
                <span>{t.contact.whatsappCta}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="contact-card">
            <div className="contact-card-head">
              <div className="contact-icon" aria-hidden="true">
                <LinkedInIcon width={20} height={20} />
              </div>
              <div>
                <h3 className="contact-label">{t.contact.linkedinLabel}</h3>
                <p className="contact-value">/in/{profile.contact.linkedinHandle}</p>
              </div>
            </div>
            <div className="contact-card-actions">
              <a
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                aria-label={`${t.contact.linkedinCta} — LinkedIn (${t.a11y.externalLinkNote})`}
              >
                <span>{t.contact.linkedinCta}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="contact-card">
            <div className="contact-card-head">
              <div className="contact-icon" aria-hidden="true">
                <GitHubIcon width={20} height={20} />
              </div>
              <div>
                <h3 className="contact-label">{t.contact.githubLabel}</h3>
                <p className="contact-value">{profile.contact.githubHandle}</p>
              </div>
            </div>
            <div className="contact-card-actions">
              <a
                href={profile.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                aria-label={`${t.contact.githubCta} — GitHub (${t.a11y.externalLinkNote})`}
              >
                <span>{t.contact.githubCta}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
