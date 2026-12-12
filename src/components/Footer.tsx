import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import type { Translations } from '../i18n/translations';

interface FooterProps {
  t: Translations;
}

export function Footer({ t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <p className="footer-copy">
            © {year} {profile.name} · {t.footer.roleNote}
          </p>
          <p className="footer-tech">{t.footer.builtWith}</p>
        </div>

        <a href="#topo" className="footer-top-link">
          <span>{t.footer.backToTop}</span>
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
