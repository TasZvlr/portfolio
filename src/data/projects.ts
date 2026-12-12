import type { LocalizedText } from '../i18n/translations';

export interface ProjectHighlight {
  id: string;
  category: LocalizedText;
  detail: LocalizedText;
}

export interface Project {
  id: string;
  featured: boolean;
  name: string;
  tagline: LocalizedText;
  summary: LocalizedText;
  liveUrl: string;
  repoUrl: string;
  previewImage: {
    src: string;
    width: number;
    height: number;
    alt: LocalizedText;
  };
  domainLabel: string;
  highlights: ProjectHighlight[];
  stack: Array<string | LocalizedText>;
}

export const projects: Project[] = [
  {
    id: 'cromoforte',
    featured: true,
    name: 'Cromoforte',
    tagline: {
      pt: 'Plataforma Web Comercial Full-Stack',
      en: 'Commercial Full-Stack Web Platform'
    },
    summary: {
      pt: 'Sistema web institucional e comercial desenvolvido em TypeScript estrito para a Cromoforte (cromagem automotiva e industrial em Salvador - BA). Combina catálogo técnico, fluxo de simulação de orçamento, rastreio de pedidos e camada administrativa protegida.',
      en: 'Institutional and commercial web platform built in strict TypeScript for Cromoforte (automotive and industrial chrome plating in Salvador, Brazil). Combines a technical service showcase, quote request workflow, order tracking, and a hardened admin layer.'
    },
    liveUrl: 'https://cromoforte.vercel.app',
    repoUrl: 'https://github.com/TasZvlr/CromoForte',
    previewImage: {
      src: '/images/cromoforte-preview.webp',
      width: 1200,
      height: 750,
      alt: {
        pt: 'Captura de tela da plataforma web Cromoforte em produção',
        en: 'Screenshot of the Cromoforte web platform live in production'
      }
    },
    domainLabel: 'cromoforte.vercel.app',
    highlights: [
      {
        id: 'backend-db',
        category: {
          pt: 'Back-end & Persistência',
          en: 'Back-end & Persistence'
        },
        detail: {
          pt: 'API em Fastify 5 com TypeScript estrito, Drizzle ORM sobre LibSQL/Turso e validação de contratos com Zod.',
          en: 'Fastify 5 API in strict TypeScript, Drizzle ORM backed by LibSQL/Turso, and runtime contract validation with Zod.'
        }
      },
      {
        id: 'security',
        category: {
          pt: 'Segurança & Autenticação',
          en: 'Security & Authentication'
        },
        detail: {
          pt: 'Hash de senhas com Argon2id, sessões SHA-256, proteção CSRF baseada em HMAC, Helmet e rate limit persistente em SQL.',
          en: 'Argon2id password hashing, SHA-256 session tokens, HMAC-based CSRF protection, Helmet headers, and persistent SQL rate limiting.'
        }
      },
      {
        id: 'frontend-ci',
        category: {
          pt: 'PWA, Testes & CI',
          en: 'PWA, Testing & CI'
        },
        detail: {
          pt: 'Build front-end com Vite 8, suporte PWA com Service Worker, suíte com 21 testes automatizados e pipeline CI no GitHub Actions.',
          en: 'Vite 8 front-end build, PWA with Service Worker support, 21 automated tests, and continuous integration via GitHub Actions.'
        }
      }
    ],
    stack: [
      'TypeScript (Strict)',
      'Fastify 5',
      'Drizzle ORM',
      'LibSQL / Turso',
      'Vite 8',
      'Zod',
      'Argon2id',
      { pt: 'Sessões SHA-256', en: 'SHA-256 Sessions' },
      'CSRF HMAC',
      { pt: 'Rate Limit SQL', en: 'SQL Rate Limit' },
      'PWA / Service Worker',
      { pt: '21 Testes Automatizados', en: '21 Automated Tests' },
      'GitHub Actions CI'
    ]
  }
  /*
   * Para adicionar o próximo projeto real, basta duplicar a estrutura abaixo:
   * {
   *   id: 'segundo-projeto',
   *   featured: false,
   *   name: 'Nome do Projeto',
   *   tagline: { pt: '...', en: '...' },
   *   summary: { pt: '...', en: '...' },
   *   liveUrl: 'https://...',
   *   repoUrl: 'https://github.com/TasZvlr/...',
   *   previewImage: {
   *     src: '/images/segundo-projeto.webp',
   *     width: 1200,
   *     height: 750,
   *     alt: { pt: '...', en: '...' }
   *   },
   *   domainLabel: '...',
   *   highlights: [...],
   *   stack: [...]
   * }
   */
];
