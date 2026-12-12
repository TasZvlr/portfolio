export type Language = 'pt' | 'en';

export interface LocalizedText {
  pt: string;
  en: string;
}

export const LANGUAGE_STORAGE_KEY = 'tassio-portfolio-lang';

export const HTML_LANG_MAP: Record<Language, string> = {
  pt: 'pt-BR',
  en: 'en'
};

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    primaryNav: string;
    languageSwitcher: string;
    openMenu: string;
    closeMenu: string;
    profilePhotoAlt: string;
    externalLinkNote: string;
    copyEmailSuccess: string;
  };
  nav: {
    about: string;
    projects: string;
    stack: string;
    education: string;
    contact: string;
  };
  hero: {
    availabilityBadge: string;
    roleHeadline: string;
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    githubAria: string;
    linkedinAria: string;
    cardHeader: string;
    cardStatus: string;
    cardLocationLabel: string;
    cardModesLabel: string;
    cardTargetLabel: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    featuredBadge: string;
    liveDemo: string;
    sourceCode: string;
    highlightsTitle: string;
    stackLabel: string;
    nextProjectBadge: string;
    nextProjectTitle: string;
    nextProjectDescription: string;
  };
  stack: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  education: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    availabilityBanner: string;
    emailLabel: string;
    sendEmail: string;
    copyEmail: string;
    copiedEmail: string;
    whatsappLabel: string;
    whatsappCta: string;
    whatsappPrefill: string;
    linkedinLabel: string;
    linkedinCta: string;
    githubLabel: string;
    githubCta: string;
  };
  footer: {
    roleNote: string;
    builtWith: string;
    backToTop: string;
  };
}

export const translations: Record<Language, Translations> = {
  pt: {
    meta: {
      title: 'Tássio Magno — Desenvolvedor Full-Stack & Back-end | Estágio 2027',
      description:
        'Portfólio profissional de Tássio Magno, Desenvolvedor Full-Stack e Back-end em formação técnica (Proz Educação, 2026). TypeScript, Node.js, Fastify, Drizzle ORM, SQL e React.'
    },
    a11y: {
      skipToContent: 'Pular para o conteúdo principal',
      primaryNav: 'Navegação principal',
      languageSwitcher: 'Selecionar idioma',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
      profilePhotoAlt: 'Retrato de Tássio Magno',
      externalLinkNote: 'abre em nova aba',
      copyEmailSuccess: 'E-mail tassiorattes@gmail.com copiado para a área de transferência.'
    },
    nav: {
      about: 'Sobre',
      projects: 'Projetos',
      stack: 'Stack',
      education: 'Formação',
      contact: 'Contato'
    },
    hero: {
      availabilityBadge: 'Disponível para Estágio 2027 · Full-Stack & Back-end',
      roleHeadline: 'Desenvolvedor Full-Stack com foco em Back-end',
      summary:
        'Construo aplicações web completas em TypeScript estrito, unindo APIs confiáveis, modelagem relacional, práticas reais de segurança e interfaces rápidas. Em formação técnica pela Proz Educação e pronto para somar em times de engenharia em 2027.',
      primaryCta: 'Ver case em destaque',
      secondaryCta: 'Entrar em contato',
      githubAria: 'Perfil no GitHub de Tássio Magno',
      linkedinAria: 'Perfil no LinkedIn de Tássio Magno',
      cardHeader: 'profile.ts',
      cardStatus: 'open_to_2027_internship',
      cardLocationLabel: 'base',
      cardModesLabel: 'modelo',
      cardTargetLabel: 'foco'
    },
    projects: {
      eyebrow: 'Case Study em Destaque',
      title: 'Engenharia aplicada em produção',
      subtitle:
        'Projeto real desenvolvido de ponta a ponta, priorizando segurança, tipagem estrita, performance e testes automatizados.',
      featuredBadge: 'Projeto Principal · Em Produção',
      liveDemo: 'Demo ao vivo',
      sourceCode: 'Código no GitHub',
      highlightsTitle: 'Decisões técnicas e arquitetura',
      stackLabel: 'Tecnologias utilizadas',
      nextProjectBadge: 'Em preparação',
      nextProjectTitle: 'Próximo projeto Full-Stack em desenvolvimento',
      nextProjectDescription:
        'Novo estudo de caso focado em arquitetura Back-end, APIs tipadas e observabilidade será publicado aqui assim que estiver validado em produção.'
    },
    stack: {
      eyebrow: 'Stack Técnica',
      title: 'Ferramentas que uso no dia a dia',
      subtitle:
        'Base sólida em desenvolvimento web moderno, do banco de dados e autenticação à entrega contínua.'
    },
    education: {
      eyebrow: 'Formação & Trajetória',
      title: 'Base acadêmica e prática real',
      subtitle:
        'Formação técnica concluída em dezembro de 2026 combinada com entregas reais de engenharia de software.'
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos conversar sobre estágio em 2027',
      subtitle:
        'Disponível para oportunidades de Estágio em Desenvolvimento Full-Stack ou Back-end. Respondo rapidamente por e-mail, LinkedIn ou WhatsApp.',
      availabilityBanner: 'Montes Claros / MG · Disponível para Remoto, Híbrido e Presencial',
      emailLabel: 'E-mail direto',
      sendEmail: 'Enviar e-mail',
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'Copiado!',
      whatsappLabel: 'WhatsApp profissional',
      whatsappCta: 'Iniciar conversa',
      whatsappPrefill:
        'Olá, Tássio! Vi seu portfólio e gostaria de conversar sobre uma oportunidade de estágio em desenvolvimento.',
      linkedinLabel: 'LinkedIn',
      linkedinCta: 'Ver perfil',
      githubLabel: 'GitHub',
      githubCta: 'Explorar repositórios'
    },
    footer: {
      roleNote: 'Desenvolvedor Full-Stack & Back-end · Estágio 2027',
      builtWith: 'Desenvolvido com React, TypeScript e Vite',
      backToTop: 'Voltar ao topo'
    }
  },
  en: {
    meta: {
      title: 'Tássio Magno — Full-Stack & Back-end Developer | 2027 Internship',
      description:
        'Professional portfolio of Tássio Magno, Full-Stack & Back-end Developer completing a Technical Degree in Systems Development (2026). TypeScript, Node.js, Fastify, Drizzle ORM, SQL, and React.'
    },
    a11y: {
      skipToContent: 'Skip to main content',
      primaryNav: 'Primary navigation',
      languageSwitcher: 'Select language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      profilePhotoAlt: 'Portrait of Tássio Magno',
      externalLinkNote: 'opens in a new tab',
      copyEmailSuccess: 'Email tassiorattes@gmail.com copied to clipboard.'
    },
    nav: {
      about: 'About',
      projects: 'Projects',
      stack: 'Stack',
      education: 'Education',
      contact: 'Contact'
    },
    hero: {
      availabilityBadge: 'Open to 2027 Internships · Full-Stack & Back-end',
      roleHeadline: 'Full-Stack Developer with a Back-end focus',
      summary:
        'I build end-to-end web applications in strict TypeScript, combining reliable APIs, relational data modeling, solid security fundamentals, and fast interfaces. Graduating in Systems Development at Proz Educação and ready to contribute to engineering teams in 2027.',
      primaryCta: 'Explore featured case',
      secondaryCta: 'Get in touch',
      githubAria: 'GitHub profile of Tássio Magno',
      linkedinAria: 'LinkedIn profile of Tássio Magno',
      cardHeader: 'profile.ts',
      cardStatus: 'open_to_2027_internship',
      cardLocationLabel: 'base',
      cardModesLabel: 'modes',
      cardTargetLabel: 'focus'
    },
    projects: {
      eyebrow: 'Featured Case Study',
      title: 'Production-grade engineering',
      subtitle:
        'Real-world commercial project built end to end with strict typing, security controls, performance optimization, and automated tests.',
      featuredBadge: 'Featured Project · Live in Production',
      liveDemo: 'Live demo',
      sourceCode: 'GitHub repo',
      highlightsTitle: 'Architecture & engineering decisions',
      stackLabel: 'Technologies used',
      nextProjectBadge: 'In progress',
      nextProjectTitle: 'Next Full-Stack case study in development',
      nextProjectDescription:
        'An upcoming case study focused on back-end architecture, typed APIs, and reliability will be published here once validated in production.'
    },
    stack: {
      eyebrow: 'Technical Stack',
      title: 'Core tools & engineering practices',
      subtitle:
        'Practical foundation across modern web development — from relational databases and authentication to continuous integration.'
    },
    education: {
      eyebrow: 'Education & Timeline',
      title: 'Academic foundation & shipped work',
      subtitle:
        'Technical degree in Systems Development completing in December 2026 alongside real production software delivery.'
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s talk about 2027 internships',
      subtitle:
        'Looking for Full-Stack or Back-end Software Engineering internship opportunities for 2027. Reach out anytime via email, LinkedIn, or WhatsApp.',
      availabilityBanner: 'Montes Claros, MG (Brazil) · Open to Remote, Hybrid & On-site',
      emailLabel: 'Direct email',
      sendEmail: 'Send email',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied!',
      whatsappLabel: 'Professional WhatsApp',
      whatsappCta: 'Start chat',
      whatsappPrefill:
        'Hi Tássio! I saw your portfolio and would like to talk about a software development internship opportunity.',
      linkedinLabel: 'LinkedIn',
      linkedinCta: 'View profile',
      githubLabel: 'GitHub',
      githubCta: 'Explore repositories'
    },
    footer: {
      roleNote: 'Full-Stack & Back-end Developer · 2027 Internship',
      builtWith: 'Built with React, TypeScript & Vite',
      backToTop: 'Back to top'
    }
  }
};

export function resolveText(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export function resolveLabel(item: string | LocalizedText, lang: Language): string {
  return typeof item === 'string' ? item : item[lang];
}

export function getStoredLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'pt';
  }
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access failures in restricted environments
  }
  return 'pt';
}
