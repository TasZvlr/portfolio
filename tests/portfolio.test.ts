import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { getWhatsAppUrl, profile } from '../src/data/profile.ts';
import { projects } from '../src/data/projects.ts';
import {
  HTML_LANG_MAP,
  resolveLabel,
  resolveText,
  translations
} from '../src/i18n/translations.ts';
import {
  getExpectedSectionScrollTop,
  NAV_SECTION_IDS,
  resolveActiveSection,
  resolveHashSection,
  type SectionOffset
} from '../src/utils/scrollspy.ts';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...collectKeys(value as Record<string, unknown>, fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys.sort();
}

function collectValues(obj: Record<string, unknown>): string[] {
  const values: string[] = [];
  for (const value of Object.values(obj)) {
    if (typeof value === 'string') {
      values.push(value);
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      values.push(...collectValues(value as Record<string, unknown>));
    }
  }
  return values;
}

test('i18n: PT and EN translation trees have identical keys and non-empty strings', () => {
  const ptKeys = collectKeys(translations.pt as unknown as Record<string, unknown>);
  const enKeys = collectKeys(translations.en as unknown as Record<string, unknown>);

  assert.deepEqual(ptKeys, enKeys);
  assert.equal(HTML_LANG_MAP.pt, 'pt-BR');
  assert.equal(HTML_LANG_MAP.en, 'en');

  for (const value of collectValues(translations.pt as unknown as Record<string, unknown>)) {
    assert.ok(value.trim().length > 0, 'PT translation contains empty string');
  }
  for (const value of collectValues(translations.en as unknown as Record<string, unknown>)) {
    assert.ok(value.trim().length > 0, 'EN translation contains empty string');
  }
});

test('profile data: real personal links, zero UTM parameters, zero personal social networks', () => {
  assert.equal(profile.name, 'Tássio Magno');
  assert.equal(profile.contact.email, 'tassiorattes@gmail.com');
  assert.equal(profile.contact.githubUrl, 'https://github.com/TasZvlr');
  assert.equal(profile.contact.linkedinUrl, 'https://www.linkedin.com/in/tássio-rattes-45b382387');
  assert.ok(!profile.contact.linkedinUrl.includes('utm_'), 'LinkedIn URL must not contain UTM params');
  assert.equal(profile.contact.resumeUrl, undefined, 'No broken resume URL should be active yet');

  const ptWa = getWhatsAppUrl('pt');
  const enWa = getWhatsAppUrl('en');
  assert.ok(ptWa.startsWith('https://wa.me/5571987670124?text='));
  assert.ok(enWa.startsWith('https://wa.me/5571987670124?text='));
  assert.notEqual(ptWa, enWa, 'WhatsApp greeting should change with active language');

  const serialized = JSON.stringify({ profile, projects, translations }).toLowerCase();
  assert.ok(!serialized.includes('tiktok'), 'Portfolio must not reference TikTok');
  assert.ok(!serialized.includes('instagram'), 'Portfolio must not reference Instagram');
});

test('projects: Cromoforte case study has valid URLs, highlights, and localized copy', () => {
  const featured = projects.find((project) => project.id === 'cromoforte');
  assert.ok(featured, 'Cromoforte project must be present');
  assert.equal(featured.liveUrl, 'https://cromoforte.vercel.app');
  assert.equal(featured.repoUrl, 'https://github.com/TasZvlr/CromoForte');
  assert.ok(featured.highlights.length >= 3);

  for (const highlight of featured.highlights) {
    assert.ok(resolveText(highlight.category, 'pt').length > 0);
    assert.ok(resolveText(highlight.category, 'en').length > 0);
    assert.ok(resolveText(highlight.detail, 'pt').length > 0);
    assert.ok(resolveText(highlight.detail, 'en').length > 0);
  }

  for (const tech of featured.stack) {
    assert.ok(resolveLabel(tech, 'pt').length > 0);
    assert.ok(resolveLabel(tech, 'en').length > 0);
  }
});

test('public assets and vercel.json security configuration exist and are valid', () => {
  const requiredAssets = [
    'public/images/tassio-profile.webp',
    'public/images/cromoforte-preview.webp',
    'public/og-image.png',
    'public/favicon.svg',
    'public/favicon.ico',
    'public/robots.txt',
    'public/sitemap.xml'
  ];

  for (const asset of requiredAssets) {
    const absPath = path.join(ROOT_DIR, asset);
    assert.ok(fs.existsSync(absPath), `Missing required asset: ${asset}`);
    assert.ok(fs.statSync(absPath).size > 0, `Empty asset file: ${asset}`);
  }

  const profileStat = fs.statSync(path.join(ROOT_DIR, 'public/images/tassio-profile.webp'));
  assert.ok(
    profileStat.size <= 60 * 1024,
    `Profile image should be lightweight WebP (got ${profileStat.size} bytes)`
  );

  const vercelConfig = JSON.parse(
    fs.readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf8')
  ) as { headers: Array<{ source: string; headers: Array<{ key: string; value: string }> }> };

  const globalHeaders = vercelConfig.headers.find((entry) => entry.source === '/(.*)');
  const assetHeaders = vercelConfig.headers.find((entry) => entry.source === '/assets/(.*)');
  assert.ok(globalHeaders, 'vercel.json must define global security headers');
  assert.ok(assetHeaders, 'vercel.json must define immutable cache headers for /assets/*');

  const headerKeys = new Set(globalHeaders.headers.map((h) => h.key));
  for (const expected of [
    'X-Content-Type-Options',
    'X-Frame-Options',
    'Referrer-Policy',
    'Permissions-Policy'
  ]) {
    assert.ok(headerKeys.has(expected), `Missing header ${expected} in vercel.json`);
  }

  const cacheHeader = assetHeaders.headers.find((h) => h.key === 'Cache-Control');
  assert.ok(cacheHeader?.value.includes('immutable'), '/assets/* must use immutable Cache-Control');
});

test('scrollspy: resolves top, intermediate sections, bottom of page, and hash targets', () => {
  const sections: SectionOffset[] = [
    { id: 'sobre', top: 72 },
    { id: 'projetos', top: 760 },
    { id: 'stack', top: 1850 },
    { id: 'formacao', top: 2550 },
    { id: 'contato', top: 3250 }
  ];

  const base = {
    sections,
    viewportHeight: 800,
    documentHeight: 3850,
    headerHeight: 72
  };

  assert.equal(NAV_SECTION_IDS[0], 'sobre');
  assert.equal(NAV_SECTION_IDS[NAV_SECTION_IDS.length - 1], 'contato');

  // Top of page always highlights first section
  assert.equal(resolveActiveSection({ ...base, scrollY: 0 }), 'sobre');
  assert.equal(resolveActiveSection({ ...base, scrollY: 2 }), 'sobre');

  // Crossing into each intermediate section
  assert.equal(resolveActiveSection({ ...base, scrollY: 680 }), 'projetos');
  assert.equal(resolveActiveSection({ ...base, scrollY: 1750 }), 'stack');
  assert.equal(resolveActiveSection({ ...base, scrollY: 2450 }), 'formacao');

  // Reaching bottom of page highlights last section even if trigger line has not passed its top
  assert.equal(
    resolveActiveSection({
      ...base,
      sections: [
        ...sections.slice(0, 4),
        { id: 'contato', top: 3400 }
      ],
      scrollY: 3050
    }),
    'contato'
  );

  // Empty sections list safely falls back
  assert.equal(resolveActiveSection({ ...base, sections: [], scrollY: 500 }), 'sobre');

  // Hash resolution maps #topo to first section and ignores unknown hashes
  assert.equal(resolveHashSection('#projetos'), 'projetos');
  assert.equal(resolveHashSection('#contato'), 'contato');
  assert.equal(resolveHashSection('#topo'), 'sobre');
  assert.equal(resolveHashSection('#desconhecido'), null);
  assert.equal(resolveHashSection(''), null);

  // Expected scroll target clamps to [0, documentHeight - viewportHeight]
  assert.equal(getExpectedSectionScrollTop(72, 72, 800, 3850), 0);
  assert.equal(getExpectedSectionScrollTop(760, 72, 800, 3850), 670);
  assert.equal(getExpectedSectionScrollTop(3400, 72, 800, 3850), 3050);
});
