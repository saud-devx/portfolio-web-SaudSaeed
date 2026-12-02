export interface EducationInfo {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
}

export interface SkillCategoryData {
  id: string;
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  _id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  periodLabel?: string;
  description: string[];
  technologies: string[];
}

export interface ProjectItem {
  _id: string;
  title: string;
  shortDescription: string;
  description: string;
  category: "frontend" | "backend" | "fullstack";
  liveUrl: string;
  adminUrl?: string;
  repoUrl?: string;
  techStack: string[];
  features: string[];
  pinned: boolean;
  visible: boolean;
  order: number;
  coverImage?: { url: string; alt: string };
}

export const HERO_DATA = {
  brandName: "Saud Saeed",
  fullName: "Saud Saeed",
  primaryHeadline: "Senior Angular Developer | Full-Stack Developer",
  shortTagline: "Angular 19+ • React • TypeScript • Node.js",
  location: "Lahore, Pakistan",
  experienceLabel: "4+ Years Experience",
  conciseBio:
    "Building scalable Angular 19+ and full-stack web apps with Signals, Standalone Components, TypeScript, React, and Node.js. Currently contributing to a US-based enterprise via Programmers Force.",
};

export const ABOUT_DATA = {
  heading: "About Me",
  subtitle: "Frontend & Full-Stack Engineering Across US, UAE & Pakistan",
  journeyHeading: "My Journey",
  expandedBio:
    "Senior Frontend & Full-Stack Developer with 4+ years of experience building scalable, user-centric web applications for teams in the US, UAE, and Pakistan—translating complex workflows into clean, reliable interfaces.",
  stats: [
    { value: "4+", label: "Years Experience" },
    { value: "20+", label: "Projects Delivered" },
    { value: "3", label: "Markets (US • UAE • PK)" },
  ],
  education: {
    degree: "BS Computer Science",
    institution: "Khawaja Fareed University of Engineering & IT",
    period: "2018 – 2022",
    cgpa: "3.13 / 4.00",
  } satisfies EducationInfo,
};

export const SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    id: "angular-frontend",
    title: "Angular & Frontend",
    skills: [
      "Angular 19+",
      "TypeScript",
      "JavaScript (ES6+)",
      "Signals (signal, computed, linkedSignal, resource)",
      "RxJS",
      "React",
      "HTML5",
      "CSS3",
      "SCSS",
    ],
  },
  {
    id: "angular-architecture",
    title: "Angular Architecture",
    skills: [
      "Standalone Components",
      "OnPush Change Detection",
      "Zoneless Architecture",
      "Deferrable Views (@defer)",
      "Built-in Control Flow (@if, @for)",
      "Functional DI (inject())",
      "Incremental Hydration",
      "Route Guards & Interceptors",
    ],
  },
  {
    id: "ui-styling",
    title: "UI & Styling",
    skills: [
      "Angular Material",
      "Bootstrap",
      "Tailwind CSS",
      "Flexbox",
      "CSS Grid",
      "Responsive Design",
    ],
  },
  {
    id: "backend-apis",
    title: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Authentication",
      "Firebase",
    ],
  },
  {
    id: "database-devops",
    title: "Database & DevOps",
    skills: [
      "MongoDB",
      "Git",
      "GitHub",
      "GitLab",
      "Jira",
      "Postman",
      "Swagger",
      "npm",
      "Yarn",
      "Vercel",
      "Netlify",
      "Firebase Hosting",
      "Render",
    ],
  },
];

export const EXPERIENCES_FALLBACK: ExperienceItem[] = [
  {
    _id: "exp-programmers-force",
    title: "Senior Angular Developer",
    company: "Programmers Force",
    location: "Lahore, Pakistan",
    startDate: "2026-02-01",
    endDate: null,
    current: true,
    periodLabel: "February 2026 – Present",
    description: [
      "Offshore Senior Angular Developer for a US-based multinational enterprise.",
      "Architect modular Angular 19+ features using Standalone Components, Signals, and Zoneless patterns.",
      "Collaborate with Agile teams across RESTful APIs, TypeScript, and Node.js/Express.js workflows.",
    ],
    technologies: [
      "Angular 19+",
      "TypeScript",
      "Signals",
      "Standalone Components",
      "Zoneless",
      "Node.js",
    ],
  },
  {
    _id: "exp-universal-plus",
    title: "Angular Developer",
    company: "Universal Plus Technologies",
    location: "Dubai, UAE",
    startDate: "2023-04-01",
    endDate: "2025-02-28",
    current: false,
    periodLabel: "April 2023 – February 2025",
    description: [
      "Built modern Angular apps using Standalone Components, Signals, RxJS, and OnPush change detection.",
      "Delivered responsive UIs with Angular Material, Bootstrap, and RESTful API integrations.",
      "Improved frontend architecture, debugging, deferrable views, and runtime performance.",
    ],
    technologies: [
      "Angular",
      "TypeScript",
      "Signals",
      "RxJS",
      "Angular Material",
      "RESTful APIs",
    ],
  },
  {
    _id: "exp-quick-rankers",
    title: "Front-End Developer",
    company: "Quick Rankers",
    location: "Lahore, Pakistan",
    startDate: "2022-08-01",
    endDate: "2023-03-31",
    current: false,
    periodLabel: "August 2022 – March 2023",
    description: [
      "Developed responsive web interfaces and e-commerce experiences across desktop and mobile.",
      "Integrated REST APIs and delivered dashboard redesigns with improved accessibility and speed.",
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Bootstrap",
      "Tailwind CSS",
      "REST APIs",
    ],
  },
];

export const PROJECTS_FALLBACK: ProjectItem[] = [
  {
    _id: "proj-mtc-solar",
    title: "MTC Solar",
    shortDescription:
      "Solar e-commerce platform for hybrid inverters, panels, and lithium storage.",
    description:
      "Solar e-commerce platform for hybrid inverters, panels, and lithium storage.",
    category: "fullstack",
    liveUrl: "https://mtcsolars.com/",
    coverImage: {
      url: "/projects/mtc-solar.jpg",
      alt: "MTC Solar storefront",
    },
    techStack: ["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    features: [],
    pinned: true,
    visible: true,
    order: 0,
  },
  {
    _id: "proj-mtc-solar-admin",
    title: "MTC Solars Inventory System",
    shortDescription:
      "Dedicated administration & inventory portal for managing solar operations and stock.",
    description:
      "Dedicated administration & inventory portal for managing solar operations and stock.",
    category: "fullstack",
    liveUrl: "https://admin.mtcsolars.com/login",
    coverImage: {
      url: "/projects/mtc-solar-admin.jpg",
      alt: "MTC Solars Inventory System login portal",
    },
    techStack: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    features: [],
    pinned: true,
    visible: true,
    order: 1,
  },
  {
    _id: "proj-axpert-power-admin",
    title: "Axpert Power Inventory Portal",
    shortDescription:
      "Solar-sector management portal for product catalogues, inventory, and transactions.",
    description:
      "Solar-sector management portal for product catalogues, inventory, and transactions.",
    category: "fullstack",
    liveUrl: "https://admin.axpertpowers.com/auth",
    coverImage: {
      url: "/projects/axpert-admin.png",
      alt: "Axpert Power Inventory Management portal",
    },
    techStack: ["React", "TypeScript", "Node.js", "RESTful APIs", "MongoDB"],
    features: [],
    pinned: true,
    visible: true,
    order: 2,
  },
  {
    _id: "proj-millat-rubber",
    title: "Millat Polymer & Rubber",
    shortDescription:
      "Industrial OEM manufacturing site with structured product categories and enquiry flows.",
    description:
      "Industrial OEM manufacturing site with structured product categories and enquiry flows.",
    category: "frontend",
    liveUrl: "https://millatrubber.com/",
    coverImage: {
      url: "/projects/millat-rubber.jpg",
      alt: "Millat Polymer & Rubber website",
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    features: [],
    pinned: false,
    visible: true,
    order: 3,
  },
  {
    _id: "proj-lala-mobiles",
    title: "Lala Mobile Accessories",
    shortDescription:
      "E-commerce storefront built for mobile accessories browsing and product discovery.",
    description:
      "E-commerce storefront built for mobile accessories browsing and product discovery.",
    category: "frontend",
    liveUrl: "https://lalamobiles.com/",
    coverImage: {
      url: "/projects/lala-mobiles.jpg",
      alt: "Lala Mobile Accessories storefront",
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
    features: [],
    pinned: false,
    visible: true,
    order: 4,
  },
];

export const CONTACT_DATA = {
  email: "saud.devx@gmail.com",
  phone: "+92 303 359 0928",
  location: "Lahore, Pakistan",
  portfolioUrl: "https://saud-saeed.vercel.app",
  portfolioLabel: "saud-saeed.vercel.app",
  linkedinUrl: "https://www.linkedin.com/in/iamsaudsaeed",
  githubUrl: "https://github.com/saud-devx",
};
