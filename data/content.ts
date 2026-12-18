export type AccentColor = "lime" | "coral" | "cobalt" | "yellow";

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
  accent: AccentColor;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Healthcare" | "E-Commerce" | "Food & Ops" | "Fintech";
  role: string;
  summary: string;
  tech: string[];
  accent: AccentColor;
  annotation: string;
  bentoSpan: "wide" | "tall" | "standard";
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  annotation: string;
  accent: AccentColor;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  promotionNote?: string;
  awardNote?: string;
  accent: AccentColor;
  highlights: string[];
}

export const SITE_CONTENT = {
  profile: {
    name: "Mukul Saini",
    initials: "MS",
    title: "Frontend Engineer (4+ Years) | Fintech & Payments",
    location: "Jaipur, Rajasthan",
    availability: "Immediate joiner",
    email: "iammukulsaini@gmail.com",
    phone: "8426847990",
    tagline:
      "I build fast, secure, responsive web interfaces with React.js, Next.js, Angular, and TypeScript.",
    about:
      "Frontend Engineer with 4+ years of experience building secure, high-performance, responsive web applications with React.js, Next.js, Angular, TypeScript, and Redux. Experienced in fintech and payments—including a multi-merchant payment admin dashboard, a PCI-aware iframe payment NPM package with single-use session tokens, and REST & GraphQL integrations across multi-portal products. Focused on component-driven architecture, state management, performance optimization, and close collaboration with clients and product teams. Employee of the Year 2025-26.",
    resumeUrl: "/Mukul Saini - Frontend Developer Resume.pdf",
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Playground", href: "#playground" },
    { label: "Work", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  marqueePrimary: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Angular",
    "JavaScript (ES6+)",
    "Redux",
    "React Hooks",
    "HTML5",
    "CSS3",
    "Chakra UI",
    "Tailwind CSS",
    "Vite",
  ],

  marqueeSecondary: [
    "SSR / CSR",
    "Component Architecture",
    "State Management",
    "Responsive Design",
    "SEO Optimization",
    "NPM Packages (tsup)",
    "Iframe Payment SDKs",
    "REST APIs",
    "GraphQL",
    "Session Auth",
    "Performance",
    "PCI-DSS UI Practices",
  ],

  stats: [
    {
      id: "experience",
      value: 4,
      suffix: "+",
      label: "Years frontend experience",
      note: "// Aug 2022 – Dec 2026",
      accent: "lime",
    },
    {
      id: "products",
      value: 6,
      suffix: "+",
      label: "Key products shipped",
      note: "// multi-portal web apps",
      accent: "coral",
    },
    {
      id: "frameworks",
      value: 3,
      suffix: "",
      label: "Core UI frameworks",
      note: "// React, Next.js & Angular",
      accent: "yellow",
    },
    {
      id: "industries",
      value: 3,
      suffix: "",
      label: "Industries delivered",
      note: "// fintech, health & e-comm",
      accent: "cobalt",
    },
  ] satisfies StatItem[],

  projects: [
    {
      id: "payment-platform-package",
      title: "Payment Platform Admin & Secure Package",
      category: "Fintech",
      role: "Frontend & SDK Developer",
      summary:
        "Payment admin dashboard and a PCI-aware, iframe-based payment NPM package built from scratch with one-time session tokens to keep card data off the client app.",
      tech: ["React.js", "Next.js", "TypeScript", "tsup"],
      accent: "lime",
      annotation: "// iframe SDK + admin UI",
      bentoSpan: "wide",
      highlights: [
        "Iframe-hosted payment screen keeping card data off the client app",
        "One-time session token auth with configurable lifetimes per client",
        "Admin dashboard for transactions and role-based views",
      ],
    },
    {
      id: "merchant-payment-platform",
      title: "Merchant Payment Management System",
      category: "Fintech",
      role: "Frontend Engineer",
      summary:
        "Role-based, multi-merchant payment platform interfaces with isolated merchant logins, permission-gated dashboards, and a one-step payment collection package.",
      tech: ["React.js", "Next.js", "TypeScript", "REST APIs"],
      accent: "coral",
      annotation: "// multi-merchant RBAC",
      bentoSpan: "tall",
      highlights: [
        "Separate logins and role-based permissions per merchant",
        "One-step payment collection package integration",
        "Third-party card and bank payment UI flows",
      ],
    },
    {
      id: "instamed",
      title: "Instamed — Medicine Delivery eCommerce",
      category: "E-Commerce",
      role: "Frontend Developer",
      summary:
        "eCommerce platform built with server-side and client-side rendering, multiple payment options, SEO optimization, and a React.js Dispatch Portal for phone orders.",
      tech: ["Next.js", "React.js", "SSR / CSR", "REST APIs"],
      accent: "cobalt",
      annotation: "// storefront + dispatch UI",
      bentoSpan: "standard",
      highlights: [
        "SSR and CSR storefront tuned for SEO performance",
        "Multiple checkout and payment option flows",
        "Customer-care Dispatch Portal in React.js for phone orders",
      ],
    },
    {
      id: "helpnow",
      title: "HelpNow — Ambulance Service Platform",
      category: "Healthcare",
      role: "Frontend & Admin UI Developer",
      summary:
        "Three-portal web application across Mumbai, Bengaluru, and Delhi with complex routing; built the Admin Panel in Angular and migrated it to Next.js and TypeScript.",
      tech: ["React.js", "Next.js", "Angular", "TypeScript", "Redux"],
      accent: "yellow",
      annotation: "// Angular → Next.js migration",
      bentoSpan: "wide",
      highlights: [
        "Three-portal app for Mumbai, Bengaluru & Delhi",
        "Admin Panel built in Angular, migrated to Next.js & TypeScript",
        "Complex multi-portal routing, Redux state & API integration",
      ],
    },
    {
      id: "healthy-meal",
      title: "Healthy Meal Subscription App",
      category: "Food & Ops",
      role: "Frontend Developer",
      summary:
        "Meal subscription service with separate admin, consumer, and kitchen portals built with Next.js and GraphQL.",
      tech: ["Next.js", "GraphQL", "TypeScript"],
      accent: "lime",
      annotation: "// admin + consumer + kitchen",
      bentoSpan: "standard",
      highlights: [
        "Dedicated admin, consumer & kitchen web portals",
        "GraphQL queries & mutations across subscription flows",
        "Responsive UI built for daily meal ordering",
      ],
    },
    {
      id: "umeed",
      title: "Umeed — Medical Web App",
      category: "Healthcare",
      role: "Frontend Developer",
      summary:
        "Medical web application featuring separate doctor and patient portals with validated REST API workflows.",
      tech: ["React.js", "REST APIs", "JavaScript (ES6+)"],
      accent: "coral",
      annotation: "// doctor & patient portals",
      bentoSpan: "standard",
      highlights: [
        "Separate doctor and patient portals with tailored views",
        "REST API consumption and client-side validation",
        "Responsive healthcare workflow screens",
      ],
    },
  ] satisfies ProjectItem[],

  skillGroups: [
    {
      id: "frameworks",
      title: "Frameworks & UI",
      annotation: "// core frontend stack",
      accent: "lime",
      items: [
        "React.js",
        "Next.js",
        "Angular",
        "React Hooks",
        "Component-driven architecture",
        "Multi-portal interfaces",
      ],
    },
    {
      id: "languages",
      title: "Languages & Styling",
      annotation: "// markup, types & design",
      accent: "cobalt",
      items: [
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Chakra UI",
        "Tailwind CSS",
        "Responsive design",
      ],
    },
    {
      id: "state-apis",
      title: "State & API Integration",
      annotation: "// client data & contracts",
      accent: "yellow",
      items: [
        "Redux",
        "State management",
        "REST APIs",
        "GraphQL",
        "Third-party payment APIs",
        "API payload validation",
      ],
    },
    {
      id: "rendering",
      title: "Rendering & Speed",
      annotation: "// performance & SEO",
      accent: "coral",
      items: [
        "Server-side rendering (SSR)",
        "Client-side rendering (CSR)",
        "SEO optimization",
        "Vite",
        "CRA → Vite migration",
        "Performance optimization",
      ],
    },
    {
      id: "packages-security",
      title: "SDKs & Auth Security",
      annotation: "// payments & isolation",
      accent: "lime",
      items: [
        "NPM package dev (tsup)",
        "Iframe payment widgets",
        "Session authentication",
        "Single-use tokens",
        "Role-based access UI",
        "PCI-DSS & secure coding",
      ],
    },
    {
      id: "tooling",
      title: "Workflow & Tooling",
      annotation: "// shipping & reviews",
      accent: "cobalt",
      items: [
        "Git",
        "GitHub",
        "GitLab",
        "Bitbucket",
        "Docker",
        "Code review & debugging",
      ],
    },
  ] satisfies SkillGroup[],

  experiences: [
    {
      id: "pinesucceed-2025",
      role: "Frontend & Payment SDK Lead (Full Stack Role)",
      company: "Pinesucceed Technologies Pvt. Ltd.",
      location: "Jaipur",
      period: "Oct 2025 – Dec 2026",
      promotionNote:
        "Promoted Oct 2025 · Focused on payment SDKs, multi-merchant UI & API integration",
      awardNote: "Employee of the Year 2025-26",
      accent: "lime",
      highlights: [
        "Built a secure, iframe-based payment NPM package from scratch (Next.js, React.js, tsup) that loads a hosted payment screen in line with PCI-DSS practices",
        "Implemented session-based authentication for payments and card additions, with single-use tokens and configurable session lifetimes per client",
        "Developed React.js and Next.js interfaces for a role-based, multi-merchant payment platform with separate permissions and logins for each merchant",
        "Delivered new client-requested features on live production apps while collaborating end-to-end across frontend and REST API integration",
      ],
    },
    {
      id: "pinesucceed-2024",
      role: "Frontend Developer (React.js and Next.js)",
      company: "Pinesucceed Technologies Pvt. Ltd.",
      location: "Jaipur",
      period: "Oct 2024 – Sept 2025",
      accent: "cobalt",
      highlights: [
        "Built production web applications using React.js, Next.js, and Vite",
        "Built an admin dashboard for a payment website handling transactions and role-based views",
        "Created a reusable NPM package using Next.js and React.js",
        "Migrated an application from Create React App to Vite, improving build speed and load performance",
      ],
    },
    {
      id: "corteams",
      role: "Frontend Developer (React.js and Next.js)",
      company: "Corteams Softtech Pvt. Ltd.",
      location: "Jaipur",
      period: "Aug 2022 – Sept 2024",
      accent: "yellow",
      highlights: [
        "Built responsive web applications using React.js and Next.js for multiple clients",
        "Worked directly with clients to gather requirements and deliver production UI solutions",
        "Handled API integrations, consuming and validating REST APIs across projects",
      ],
    },
  ] satisfies ExperienceItem[],

  education: {
    degree: "B.Tech",
    institution: "Poornima College of Engineering",
    location: "Jaipur",
    period: "2016–2020",
  },

  award: {
    title: "Employee of the Year 2025-26",
    organization: "Pinesucceed Technologies Pvt. Ltd.",
    note: "Recognized at Pinesucceed Technologies Pvt. Ltd. for contributions during the 2025–26 cycle.",
  },
} as const;
