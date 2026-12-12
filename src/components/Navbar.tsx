import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import type { Language, Translations } from '../i18n/translations';
import {
  getExpectedSectionScrollTop,
  NAV_SECTION_IDS,
  resolveActiveSection,
  resolveHashSection,
  type SectionId,
  type SectionOffset
} from '../utils/scrollspy';

interface NavbarProps {
  lang: Language;
  t: Translations;
  onChangeLang: (lang: Language) => void;
}

interface NavItem {
  id: SectionId;
  href: `#${SectionId}`;
  label: string;
}

function getInitialActiveSection(): SectionId {
  if (typeof window === 'undefined') {
    return NAV_SECTION_IDS[0];
  }
  return resolveHashSection(window.location.hash) ?? NAV_SECTION_IDS[0];
}

export function Navbar({ lang, t, onChangeLang }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>(getInitialActiveSection);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const headerInnerRef = useRef<HTMLDivElement | null>(null);
  const sectionOffsetsRef = useRef<SectionOffset[]>([]);
  const headerHeightRef = useRef(72);
  const docHeightRef = useRef(0);
  const manualLockIdRef = useRef<SectionId | null>(null);
  const manualLockTimerRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const measureRafRef = useRef<number | null>(null);

  const navItems: NavItem[] = [
    { id: 'sobre', href: '#sobre', label: t.nav.about },
    { id: 'projetos', href: '#projetos', label: t.nav.projects },
    { id: 'stack', href: '#stack', label: t.nav.stack },
    { id: 'formacao', href: '#formacao', label: t.nav.education },
    { id: 'contato', href: '#contato', label: t.nav.contact }
  ];

  const measureSectionOffsets = useCallback(() => {
    const scrollY = window.scrollY || window.pageYOffset;
    headerHeightRef.current = headerInnerRef.current
      ? headerInnerRef.current.getBoundingClientRect().height
      : 72;
    docHeightRef.current = document.documentElement.scrollHeight;

    const offsets: SectionOffset[] = [];
    for (const id of NAV_SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) {
        offsets.push({
          id,
          top: element.getBoundingClientRect().top + scrollY
        });
      }
    }
    sectionOffsetsRef.current = offsets;
  }, []);

  const updateScrollState = useCallback(() => {
    const scrollY = window.scrollY || window.pageYOffset;
    setIsScrolled(scrollY > 20);

    if (manualLockIdRef.current !== null) {
      const lockedEntry = sectionOffsetsRef.current.find(
        (entry) => entry.id === manualLockIdRef.current
      );
      if (lockedEntry) {
        const expectedScroll = getExpectedSectionScrollTop(
          lockedEntry.top,
          headerHeightRef.current,
          window.innerHeight,
          docHeightRef.current
        );
        if (Math.abs(scrollY - expectedScroll) <= 32) {
          manualLockIdRef.current = null;
          if (manualLockTimerRef.current !== null) {
            window.clearTimeout(manualLockTimerRef.current);
            manualLockTimerRef.current = null;
          }
        }
      }
      return;
    }

    const nextActive = resolveActiveSection({
      sections: sectionOffsetsRef.current,
      scrollY,
      viewportHeight: window.innerHeight,
      documentHeight: docHeightRef.current,
      headerHeight: headerHeightRef.current
    });
    setActiveSection(nextActive);
  }, []);

  const scheduleMeasure = useCallback(() => {
    if (measureRafRef.current !== null) return;
    measureRafRef.current = window.requestAnimationFrame(() => {
      measureRafRef.current = null;
      measureSectionOffsets();
      updateScrollState();
    });
  }, [measureSectionOffsets, updateScrollState]);

  const lockManualSelection = useCallback(
    (targetId: SectionId) => {
      manualLockIdRef.current = targetId;
      setActiveSection(targetId);

      if (manualLockTimerRef.current !== null) {
        window.clearTimeout(manualLockTimerRef.current);
      }

      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      manualLockTimerRef.current = window.setTimeout(
        () => {
          manualLockIdRef.current = null;
          manualLockTimerRef.current = null;
          measureSectionOffsets();
          updateScrollState();
        },
        prefersReducedMotion ? 120 : 850
      );
    },
    [measureSectionOffsets, updateScrollState]
  );

  useEffect(() => {
    const scheduleScrollUpdate = () => {
      if (scrollRafRef.current !== null) return;
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null;
        updateScrollState();
      });
    };

    const syncFromLocationHash = () => {
      const hashSection = resolveHashSection(window.location.hash);
      if (hashSection) {
        lockManualSelection(hashSection);
        return;
      }
      measureSectionOffsets();
      updateScrollState();
    };

    measureSectionOffsets();
    syncFromLocationHash();

    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    window.addEventListener('load', scheduleMeasure, { once: true });
    window.addEventListener('hashchange', syncFromLocationHash);
    window.addEventListener('popstate', syncFromLocationHash);

    let resizeObserver: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(() => scheduleMeasure());
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', scheduleScrollUpdate);
      window.removeEventListener('resize', scheduleMeasure);
      window.removeEventListener('load', scheduleMeasure);
      window.removeEventListener('hashchange', syncFromLocationHash);
      window.removeEventListener('popstate', syncFromLocationHash);
      resizeObserver?.disconnect();

      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
      if (measureRafRef.current !== null) {
        window.cancelAnimationFrame(measureRafRef.current);
        measureRafRef.current = null;
      }
      if (manualLockTimerRef.current !== null) {
        window.clearTimeout(manualLockTimerRef.current);
        manualLockTimerRef.current = null;
      }
    };
  }, [lockManualSelection, measureSectionOffsets, scheduleMeasure, updateScrollState]);

  useEffect(() => {
    scheduleMeasure();
  }, [lang, menuOpen, scheduleMeasure]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (!menuOpen) return;
      const target = event.target as Node | null;
      if (target && headerRef.current && !headerRef.current.contains(target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div ref={headerInnerRef} className="container header-inner">
        <a
          href="#topo"
          className="brand"
          aria-label={profile.name}
          onClick={() => {
            lockManualSelection(NAV_SECTION_IDS[0]);
            setMenuOpen(false);
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            {profile.monogram}
          </span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <nav className="desktop-nav" aria-label={t.a11y.primaryNav}>
          <ul className="nav-list">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => lockManualSelection(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <div className="lang-toggle" role="group" aria-label={t.a11y.languageSwitcher}>
            <button
              type="button"
              className={`lang-btn ${lang === 'pt' ? 'is-active' : ''}`}
              aria-pressed={lang === 'pt'}
              onClick={() => onChangeLang('pt')}
            >
              PT
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label={t.a11y.primaryNav}>
          <ul className="mobile-nav-list">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => {
                      lockManualSelection(item.id);
                      setMenuOpen(false);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
