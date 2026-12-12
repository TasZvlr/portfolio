import type { Language, LocalizedText } from '../i18n/translations';
import { translations } from '../i18n/translations';

export interface StackCategory {
  id: 'backend' | 'frontend' | 'engineering';
  title: LocalizedText;
  description: LocalizedText;
  items: Array<string | LocalizedText>;
}

export interface TimelineEntry {
  id: string;
  period: LocalizedText;
  title: LocalizedText;
  organization: LocalizedText;
  description: LocalizedText;
  badge: LocalizedText;
  kind: 'education' | 'project';
}

export interface ProfileData {
  name: string;
  monogram: string;
  targetRole: LocalizedText;
  location: LocalizedText;
  workModes: LocalizedText;
  photo: {
    src: string;
    width: number;
    height: number;
  };
  contact: {
    email: string;
    whatsappNumber: string;
    whatsappDisplay: string;
    githubUrl: string;
    githubHandle: string;
    linkedinUrl: string;
    linkedinHandle: string;
    /**
     * Campo opcional para ativar botão de currículo em PDF no futuro:
     * basta adicionar o arquivo em `public/cv-tassio-magno.pdf` e descomentar abaixo.
     */
    // resumeUrl?: string;
    resumeUrl?: string;
  };
  heroBadges: string[];
  stackCategories: StackCategory[];
  timeline: TimelineEntry[];
}

export const profile: ProfileData = {
  name: 'Tássio Magno',
  monogram: 'TM',
  targetRole: {
    pt: 'Estágio em Desenvolvimento Full-Stack / Back-end (2027)',
    en: 'Full-Stack / Back-end Developer Intern (2027)'
  },
  location: {
    pt: 'Montes Claros / MG',
    en: 'Montes Claros, MG · Brazil'
  },
  workModes: {
    pt: 'Remoto · Híbrido · Presencial',
    en: 'Remote · Hybrid · On-site'
  },
  photo: {
    src: '/images/tassio-profile.webp',
    width: 240,
    height: 240
  },
  contact: {
    email: 'tassiorattes@gmail.com',
    whatsappNumber: '5571987670124',
    whatsappDisplay: '+55 71 98767-0124',
    githubUrl: 'https://github.com/TasZvlr',
    githubHandle: '@TasZvlr',
    linkedinUrl: 'https://www.linkedin.com/in/tássio-rattes-45b382387',
    linkedinHandle: 'tássio-rattes'
    // resumeUrl: '/cv-tassio-magno.pdf',
  },
  heroBadges: ['TypeScript', 'Node.js', 'Fastify', 'Drizzle ORM', 'SQL / Turso', 'React / Vite'],
  stackCategories: [
    {
      id: 'backend',
      title: {
        pt: 'Back-end & Banco de Dados',
        en: 'Back-end & Databases'
      },
      description: {
        pt: 'APIs tipadas, modelagem relacional e validação de entrada em tempo de execução.',
        en: 'Typed APIs, relational modeling, and runtime schema validation.'
      },
      items: [
        'Node.js',
        'TypeScript (Strict)',
        'Fastify 5',
        'Drizzle ORM',
        'SQL / LibSQL / Turso',
        'Zod',
        'REST APIs'
      ]
    },
    {
      id: 'frontend',
      title: {
        pt: 'Front-end & Web',
        en: 'Front-end & Web'
      },
      description: {
        pt: 'Interfaces rápidas, responsivas, acessíveis e otimizadas para produção.',
        en: 'Fast, responsive, accessible interfaces built for production.'
      },
      items: [
        'React',
        'Vite',
        { pt: 'HTML5 Semântico', en: 'Semantic HTML5' },
        { pt: 'CSS3 Moderno', en: 'Modern CSS3' },
        'PWA & Service Workers',
        { pt: 'Acessibilidade (A11y)', en: 'Accessibility (A11y)' }
      ]
    },
    {
      id: 'engineering',
      title: {
        pt: 'Engenharia, Segurança & Qualidade',
        en: 'Engineering, Security & Quality'
      },
      description: {
        pt: 'Controles de segurança na camada de aplicação, testes automatizados e CI.',
        en: 'Application-layer security controls, automated testing, and CI pipelines.'
      },
      items: [
        { pt: 'Argon2id & Sessões SHA-256', en: 'Argon2id & SHA-256 Sessions' },
        { pt: 'CSRF (HMAC) & Rate Limit SQL', en: 'CSRF (HMAC) & SQL Rate Limit' },
        'Helmet & Security Headers',
        { pt: 'Testes Automatizados', en: 'Automated Testing' },
        'Git & GitHub Actions (CI)',
        { pt: 'Deploy Vercel', en: 'Vercel Deployment' }
      ]
    }
  ],
  timeline: [
    {
      id: 'cromoforte-production',
      period: {
        pt: '2026 · Em produção',
        en: '2026 · Live in Production'
      },
      title: {
        pt: 'Cromoforte — Plataforma Web Comercial Full-Stack',
        en: 'Cromoforte — Commercial Full-Stack Web Platform'
      },
      organization: {
        pt: 'Projeto real publicado em cromoforte.vercel.app',
        en: 'Production release at cromoforte.vercel.app'
      },
      description: {
        pt: 'Arquitetura e implementação completa com Fastify 5, Drizzle ORM + LibSQL/Turso, validação Zod, autenticação Argon2id, sessões SHA-256, CSRF HMAC, rate limit persistente em SQL, PWA, 21 testes automatizados e CI no GitHub Actions.',
        en: 'End-to-end architecture and implementation using Fastify 5, Drizzle ORM + LibSQL/Turso, Zod validation, Argon2id auth, SHA-256 sessions, HMAC CSRF protection, persistent SQL rate limiting, PWA, 21 automated tests, and GitHub Actions CI.'
      },
      badge: {
        pt: 'Projeto em Produção',
        en: 'Shipped Project'
      },
      kind: 'project'
    },
    {
      id: 'proz-educacao',
      period: {
        pt: 'Conclusão em 16/12/2026',
        en: 'Graduating Dec 16, 2026'
      },
      title: {
        pt: 'Técnico em Desenvolvimento de Sistemas',
        en: 'Technical Degree in Systems Development'
      },
      organization: {
        pt: 'Proz Educação — Unidade Montes Claros / MG',
        en: 'Proz Educação — Montes Claros, MG Campus'
      },
      description: {
        pt: 'Formação técnica focada em lógica de programação, bancos de dados relacionais, desenvolvimento web front-end e back-end, versionamento e boas práticas de engenharia de software.',
        en: 'Technical program focused on software logic, relational databases, front-end and back-end web development, version control, and software engineering best practices.'
      },
      badge: {
        pt: 'Formação Técnica',
        en: 'Technical Degree'
      },
      kind: 'education'
    },
    {
      id: 'high-school',
      period: {
        pt: 'Concluído em 2026',
        en: 'Completed in 2026'
      },
      title: {
        pt: 'Ensino Médio',
        en: 'High School Diploma'
      },
      organization: {
        pt: 'Montes Claros / MG',
        en: 'Montes Claros, MG · Brazil'
      },
      description: {
        pt: 'Formação escolar concluída em paralelo ao curso técnico, garantindo dedicação integral para iniciar a trajetória profissional em estágio de desenvolvimento em 2027.',
        en: 'Completed alongside the technical degree, ensuring full readiness to start a software engineering internship in 2027.'
      },
      badge: {
        pt: 'Formação Base',
        en: 'Academic'
      },
      kind: 'education'
    }
  ]
};

export function getWhatsAppUrl(lang: Language): string {
  const message = encodeURIComponent(translations[lang].contact.whatsappPrefill);
  return `https://wa.me/${profile.contact.whatsappNumber}?text=${message}`;
}
