export type Locale = "pt" | "en";

/**
 * Prefixo de publicação em subpasta (ex.: GitHub Pages em /portifolio).
 * Vazio no desenvolvimento e em domínio próprio; veja o README.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const withBase = (path: string) => `${basePath}${path}`;
type Localized<T> = Record<Locale, T>;

type Photo = {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
};

type Portrait = Photo & {
  variants?: readonly Pick<Photo, "src" | "width">[];
};

type Experience = {
  id: string;
  company: string;
  role: Localized<string>;
  project: Localized<string>;
  summary: Localized<string>;
  responsibilities: Localized<readonly string[]>;
  technologies?: readonly string[];
};

const contact = {
  email: "pedrolmm123321@gmail.com",
  whatsapp: {
    display: "",
    href: "",
  },
  linkedin: "https://www.linkedin.com/in/pedro-luiz-moreira-mariano/",
  github: "https://github.com/pedroluizmm",
};

export const profile: {
  name: string;
  fullName: string;
  title: string;
  location: Localized<string>;
  city: Localized<string>;
  university: string;
  degree: Localized<string>;
  educationStatus: Localized<string>;
  educationProgress: number;
  educationExpected: number | null;
  contact: typeof contact;
  portrait: Portrait;
  resume: Localized<string | null>;
} = {
  name: "Pedro Mariano",
  fullName: "Pedro Luiz Moreira Mariano",
  title: "Software Engineer & Full Stack Developer",
  location: { pt: "Fortaleza, Ceará, Brasil", en: "Fortaleza, Ceará, Brazil" },
  city: { pt: "Fortaleza, Brasil", en: "Fortaleza, Brazil" },
  university: "Universidade de Fortaleza — UNIFOR",
  degree: {
    pt: "Bacharelado em Ciência da Computação",
    en: "BSc in Computer Science",
  },
  educationStatus: { pt: "Em andamento", en: "In progress" },
  /**
   * Andamento do curso entre 0 e 1, usado só pela barra do card de
   * formação. Ajuste para o andamento real.
   */
  educationProgress: 0.7,
  /** Ano previsto de conclusão. Fica oculto enquanto for null. */
  educationExpected: null,
  contact,
  portrait: {
    src: withBase("/assets/pedro-mariano-1024.webp"),
    width: 1024,
    height: 1536,
    alt: { pt: "Retrato de Pedro Mariano", en: "Portrait of Pedro Mariano" },
    variants: [
      { src: withBase("/assets/pedro-mariano-400.webp"), width: 400 },
      { src: withBase("/assets/pedro-mariano-720.webp"), width: 720 },
    ],
  },
  resume: { pt: null, en: null },
};

export const experiences: readonly Experience[] = [
  {
    id: "sistemas-corporativos",
    company: "WebStore",
    role: {
      pt: "Estagiário → Desenvolvedor Júnior",
      en: "Intern → Junior Developer",
    },
    project: { pt: "Painel da WebStore", en: "WebStore dashboard" },
    summary: {
      pt: "Atuei no painel administrativo da plataforma de e-commerce, usado por lojistas para gerenciar suas lojas virtuais.",
      en: "I worked on the e-commerce platform’s admin dashboard, where merchants manage their online stores.",
    },
    responsibilities: {
      pt: [
        "Implementei funcionalidades no painel e dei manutenção em fluxos existentes.",
        "Resolvi problemas técnicos em colaboração com a equipe de desenvolvimento.",
      ],
      en: [
        "Implemented dashboard features and maintained existing workflows.",
        "Worked with the development team to resolve technical issues.",
      ],
    },
  },
  {
    id: "terrabrasilis",
    company: "Space Odyssey Code & Design",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    project: { pt: "Terra Brasilis", en: "Terra Brasilis" },
    summary: {
      pt: "Atuei em um sistema para gerir eventos de venda de lotes. A ferramenta reúne a gestão de clientes, a validação de etapas e o acompanhamento das negociações em tempo real.",
      en: "I worked on a system for land sales events that brings together client management, workflow validation, and real-time deal tracking.",
    },
    responsibilities: {
      pt: [
        "Contribuí para melhorias na interface e para a implementação e manutenção de funcionalidades no front-end e no back-end.",
        "Integrei serviços, fiz deploy com AWS Amplify e alinhei demandas com o Product Owner e os clientes.",
        "Apoiei a operação da ferramenta durante o evento MARINA e identifiquei pontos de melhoria em campo.",
      ],
      en: [
        "Improved the interface and helped implement and maintain front-end and back-end features.",
        "Integrated services, deployed with AWS Amplify, and worked with the product owner and clients on priorities.",
        "Supported the team using the system at the MARINA event and identified improvements from on-site use.",
      ],
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Sass",
      "Node.js",
      "MongoDB",
      "Postman",
      "AWS Amplify",
    ],
  },
  {
    id: "saudehd",
    company: "HealthDev",
    role: {
      pt: "Estagiário de Desenvolvimento Front-end",
      en: "Front-end Development Intern",
    },
    project: { pt: "SaúdeHD", en: "SaúdeHD" },
    summary: {
      pt: "O SaúdeHD é um software de gestão para clínicas e consultórios.",
      en: "SaúdeHD is practice management software for clinics and medical offices.",
    },
    responsibilities: {
      pt: [
        "Desenvolvi interfaces web e implementei funcionalidades no front-end do SaúdeHD.",
      ],
      en: [
        "Built web interfaces and implemented front-end features for SaúdeHD.",
      ],
    },
  },
];

export const expertise: readonly {
  title: Localized<string>;
  skills: Localized<string>;
}[] = [
  {
    title: { pt: "Linguagens de programação", en: "Programming Languages" },
    skills: {
      pt: "TypeScript, JavaScript, Python, Java, C#, Rust",
      en: "TypeScript, JavaScript, Python, Java, C#, Rust",
    },
  },
  {
    title: { pt: "Desenvolvimento web", en: "Web Development" },
    skills: {
      pt: "React, Next.js, front-end, back-end, integração de sistemas e APIs",
      en: "React, Next.js, front end, back end, systems and API integration",
    },
  },
  {
    title: { pt: "Engenharia de software", en: "Software Engineering" },
    skills: {
      pt: "Arquitetura de software, padrões de projeto, qualidade de código e resolução de problemas",
      en: "Software architecture, design patterns, code quality and problem solving",
    },
  },
  {
    title: { pt: "Infraestrutura e ferramentas", en: "Infrastructure & Tools" },
    skills: {
      pt: "Git, GitHub, AWS Amplify, DevOps",
      en: "Git, GitHub, AWS Amplify, DevOps",
    },
  },
  {
    title: { pt: "Produto e inovação", en: "Product & Innovation" },
    skills: {
      pt: "UI/UX, desenvolvimento de produto e IA aplicada à engenharia de software",
      en: "UI/UX, product development and AI applied to software engineering",
    },
  },
];

export const sectionIds = [
  "inicio",
  "sobre",
  "experiencia",
  "contato",
] as const;
export type SectionId = (typeof sectionIds)[number];
export const paths = {
  pt: withBase("/"),
  en: withBase("/en/"),
} satisfies Localized<string>;
export const resumePaths = {
  pt: withBase("/curriculo/"),
  en: withBase("/en/resume/"),
} satisfies Localized<string>;

type Copy = {
  htmlLang: string;
  nav: Record<SectionId, string>;
  navLabel: string;
  skip: string;
  menu: string;
  resume: string;
  resumePrint: string;
  portfolio: string;
  aboutTitle: string;
  aboutLead: string;
  aboutParagraphs: readonly string[];
  education: string;
  educationExpected: string;
  experienceLabel: string;
  experienceTitle: string;
  technologies: string;
  skillsLabel: string;
  skillsTitle: string;
  contactLabel: string;
  contactTitle: readonly [string, string];
  backTop: string;
  description: string;
};

export const copy: Localized<Copy> = {
  pt: {
    htmlLang: "pt-BR",
    nav: {
      inicio: "Início",
      sobre: "Sobre",
      experiencia: "Experiência",
      contato: "Contato",
    },
    navLabel: "Navegação principal",
    skip: "Pular para o conteúdo",
    menu: "Menu",
    resume: "Currículo",
    resumePrint: "Imprimir ou salvar em PDF",
    portfolio: "Portfólio profissional",
    aboutTitle: "Sobre mim",
    aboutLead: "Engenharia de software para resolver problemas reais.",
    aboutParagraphs: [
      "Sou desenvolvedor Full Stack e graduando em Ciência da Computação pela Universidade de Fortaleza. Trabalho com desenvolvimento de software, integração de sistemas, arquitetura de aplicações e construção de experiências digitais.",
      "Na minha trajetória, ajudei a desenvolver e evoluir soluções corporativas em equipes multidisciplinares, contribuindo para decisões técnicas e de produto.",
    ],
    education: "Formação",
    educationExpected: "Conclusão prevista",
    experienceLabel: "Experiência",
    experienceTitle: "Trajetória profissional.",
    technologies: "Tecnologias",
    skillsLabel: "Competências",
    skillsTitle: "Prática técnica.",
    contactLabel: "Contato",
    contactTitle: ["Vamos construir algo", "que faça sentido."],
    backTop: "Voltar ao início",
    description:
      "Portfólio de Pedro Mariano, engenheiro de software e desenvolvedor Full Stack em Fortaleza. Experiência, projetos profissionais e contato.",
  },
  en: {
    htmlLang: "en",
    nav: {
      inicio: "Home",
      sobre: "About",
      experiencia: "Experience",
      contato: "Contact",
    },
    navLabel: "Main navigation",
    skip: "Skip to content",
    menu: "Menu",
    resume: "Résumé",
    resumePrint: "Print or save as PDF",
    portfolio: "Professional portfolio",
    aboutTitle: "About me",
    aboutLead: "Software engineering for real-world problems.",
    aboutParagraphs: [
      "I’m a full stack developer and a Computer Science undergraduate at the University of Fortaleza. My work spans software development, systems integration, application architecture and digital experiences.",
      "I’ve helped build and improve enterprise software alongside cross-functional teams, contributing to both technical and product decisions.",
    ],
    education: "Education",
    educationExpected: "Expected",
    experienceLabel: "Experience",
    experienceTitle: "Professional experience.",
    technologies: "Technologies",
    skillsLabel: "Expertise",
    skillsTitle: "Technical practice.",
    contactLabel: "Contact",
    contactTitle: ["Let’s build something", "meaningful."],
    backTop: "Back to top",
    description:
      "Portfolio of Pedro Mariano, software engineer and full stack developer in Fortaleza, Brazil. Experience, professional work and contact details.",
  },
};

export const contacts = [
  { label: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", href: contact.github },
  { label: "WhatsApp", href: contact.whatsapp.href },
  { label: "E-mail", href: `mailto:${contact.email}` },
];
