# Portfólio Profissional — Tássio Magno

Portfólio bilíngue (**PT-BR / EN**) desenvolvido em **React + TypeScript (strict) + Vite**, focado em oportunidades de **Estágio em Desenvolvimento Full-Stack e Back-end (2027)**.

## Stack

- **Front-end:** React 19, TypeScript (strict mode), Vite 6
- **Estilização:** CSS modular com design tokens (`Deep Slate #070B14`, `Esmeralda #10B981`, `Índigo #6366F1`), tipografia `Space Grotesk`, `Inter` e `JetBrains Mono`
- **Ícones:** `lucide-react` + SVGs leves com `aria-hidden="true"`
- **i18n:** Alternância completa **PT-BR / EN** persistida em `localStorage`, atualizando `document.documentElement.lang`, `<title>`, `<meta name="description">` e mensagem do WhatsApp
- **Testes:** `tsx` + `node:test` validando i18n, integridade de dados/links, assets otimizados e headers do `vercel.json`
- **Deploy:** Configurado para Vercel com headers de segurança e cache imutável para `/assets/*`

## Estrutura do Projeto

```text
├── public/
│   ├── images/
│   │   ├── tassio-profile.webp       # Foto otimizada (480x480 WebP)
│   │   └── cromoforte-preview.webp   # Captura otimizada do case Cromoforte
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── og-image.png                  # Card Open Graph 1200x630
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── BrandIcons.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── StackSection.tsx
│   ├── data/
│   │   ├── profile.ts                # Dados pessoais, stack e formação
│   │   └── projects.ts               # Case studies (pronto para novos projetos)
│   ├── i18n/
│   │   └── translations.ts           # Traduções completas PT-BR e EN
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── tests/
│   └── portfolio.test.ts
├── index.html
├── vercel.json
└── vite.config.ts
```

## Scripts

```bash
npm install         # Instala dependências
npm run dev         # Servidor de desenvolvimento Vite
npm run typecheck   # Verificação TypeScript estrita (tsc --noEmit)
npm test            # Executa testes unitários (i18n, dados, links, assets)
npm run build       # Typecheck + build de produção em dist/
npm run preview     # Pré-visualização local do build de produção
```

## Como adicionar novos projetos ou currículo em PDF

- **Novo projeto:** adicione uma nova entrada tipada no array `projects` em `src/data/projects.ts` e salve a imagem otimizada em `public/images/`.
- **Currículo em PDF (futuro):** coloque o arquivo em `public/cv-tassio-magno.pdf` e descomente o campo `resumeUrl` em `src/data/profile.ts`.
