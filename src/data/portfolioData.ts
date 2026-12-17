export interface ExpertiseGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: string[];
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
  categoryLabel?: string;
  category: "frontend" | "backend" | "fullstack";
  shortDescription: string;
  description: string;
  role: string;
  contribution: string;
  liveUrl: string;
  adminUrl?: string;
  repoUrl?: string;
  techStack: string[];
  features: string[];
  pinned: boolean;
  visible: boolean;
  order: number;
  coverImage?: { url: string; alt: string };
  secondaryImage?: { url: string; alt: string };
}

export const HERO_DATA = {
  fullName: "Saud Saeed",
  roleTitle: "MEAN Stack Developer",
  tagline:
    "Building scalable web applications, intelligent digital experiences and complete business solutions.",
  stackIndicators: ["Angular", "Node.js", "Express.js", "MongoDB"],
  location: "Lahore, Pakistan",
  experienceLabel: "4+ Years Experience",
};

export const ABOUT_DATA = {
  eyebrow: "About Me",
  name: "Saud Saeed",
  roleLine: "MEAN Stack Developer | Full-Stack Web Developer",
  headline:
    "Engineering practical, maintainable web systems with clean interfaces and reliable backend architecture.",
  summary:
    "I am a full-stack web developer specializing in building scalable web applications using Angular, Node.js, Express.js and MongoDB. I also have experience with React, API integrations, authentication, database management and business application development.",
  focusNote:
    "Focused on delivering production-ready interfaces paired with predictable APIs, structured data models, and responsive performance across desktop and mobile.",
  facts: [
    { label: "Career Start", value: "2022" },
    { label: "Experience", value: "4+ Years" },
    { label: "Primary Stack", value: "MEAN + React" },
    { label: "Based In", value: "Lahore, PK" },
  ],
};

export const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend Development",
    summary:
      "Component-driven SPAs, reactive state flows, and responsive user interfaces.",
    items: [
      "Angular",
      "TypeScript",
      "JavaScript",
      "React.js",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend Development",
    summary:
      "RESTful APIs, role-based authentication, middleware, and third-party integrations.",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
      "API Integration",
      "Firebase",
    ],
  },
  {
    id: "database",
    index: "03",
    title: "Database",
    summary:
      "Schema design, aggregation queries, indexing, and cloud cluster management.",
    items: ["MongoDB", "MongoDB Atlas"],
  },
  {
    id: "devops",
    index: "04",
    title: "Development & Deployment",
    summary:
      "Version control, API verification, cloud hosting pipelines, and cross-device QA.",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "API Testing",
      "Responsive Development",
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    _id: "proj-mtc-solar",
    title: "MTC Solar",
    categoryLabel: "Full-Stack E-Commerce & Admin Suite",
    category: "fullstack",
    shortDescription:
      "Solar business web platform paired with an inventory and operations administration portal.",
    description:
      "Complete solar hardware business solution combining a customer-facing storefront for panels, hybrid inverters, and lithium storage with a dedicated administration and inventory portal.",
    role: "Full-Stack Web Developer",
    contribution:
      "Built the customer storefront, product presentation flows, and the dedicated admin & inventory management portal.",
    liveUrl: "https://mtcsolars.com/",
    adminUrl: "https://admin.mtcsolars.com/login",
    coverImage: {
      url: "/projects/mtc-solar.jpg",
      alt: "MTC Solar customer storefront showing pre-engineered solar hardware",
    },
    secondaryImage: {
      url: "/projects/mtc-solar-admin.jpg",
      alt: "MTC Solars Inventory System administration login portal",
    },
    techStack: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    features: [
      "Product showcase for panels, inverters, and lithium battery systems",
      "Dedicated administration portal for inventory and stock tracking",
      "Structured business operations and content management workflows",
    ],
    pinned: true,
    visible: true,
    order: 0,
  },
  {
    _id: "proj-axpert-powers",
    title: "Axpert Powers",
    categoryLabel: "Inventory & Business Management App",
    category: "fullstack",
    shortDescription:
      "Inventory and business management application handling product stock, user roles, and financial workflows.",
    description:
      "Dedicated solar-sector inventory and business management application designed for tracking product catalogues, stock levels, role-based access, and transaction workflows.",
    role: "Full-Stack Developer",
    contribution:
      "Implemented inventory modules, role-aware authentication workflows, stock tracking, and transaction management views.",
    liveUrl: "https://admin.axpertpowers.com/auth",
    coverImage: {
      url: "/projects/axpert-admin.png",
      alt: "Axpert Power Solar Energy inventory management login screen",
    },
    techStack: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    features: [
      "Product catalogue and stock handling",
      "User role management and authenticated portal access",
      "Business and financial transaction workflows",
    ],
    pinned: true,
    visible: true,
    order: 1,
  },
  {
    _id: "proj-millat-rubber",
    title: "Millat Polymer & Rubber",
    categoryLabel: "Industrial Manufacturing Website",
    category: "frontend",
    shortDescription:
      "Industrial manufacturing web presence showcasing automotive rubber catalogues and quotation inquiries.",
    description:
      "Corporate and product showcase website for Millat Polymer & Rubber (Pvt) Ltd, presenting OEM automotive and industrial polymer lines with structured technical catalogues and quote inquiry workflows.",
    role: "Frontend Developer",
    contribution:
      "Engineered responsive product category views, technical catalogue layouts, and customer quotation inquiry flows.",
    liveUrl: "https://millatrubber.com/",
    coverImage: {
      url: "/projects/millat-rubber.jpg",
      alt: "Millat Polymer & Rubber industrial manufacturing website homepage",
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    features: [
      "Structured industrial product categories and specifications",
      "Technical catalogue presentation for automotive OEM clients",
      "Direct quotation and customer inquiry workflows",
    ],
    pinned: false,
    visible: true,
    order: 2,
  },
  {
    _id: "proj-lala-mobiles",
    title: "Lala Mobiles",
    categoryLabel: "E-Commerce Storefront & Admin",
    category: "fullstack",
    shortDescription:
      "Online mobile accessories storefront with product discovery, cart flows, and store administration.",
    description:
      "Customer-facing e-commerce storefront for Lala Mobile Accessories offering fast browsing across chargers, cables, earbuds, and gadgets, paired with administrative product management.",
    role: "Full-Stack Developer",
    contribution:
      "Developed the responsive e-commerce browsing UI, product discovery filters, and backend administration integrations.",
    liveUrl: "https://lalamobiles.com/",
    coverImage: {
      url: "/projects/lala-mobiles.jpg",
      alt: "Lala Mobile Accessories online storefront homepage",
    },
    techStack: ["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS", "REST APIs"],
    features: [
      "Interactive product browsing and category filtering",
      "Responsive mobile-first online shopping experience",
      "Administration features for catalogue and store updates",
    ],
    pinned: false,
    visible: true,
    order: 3,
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
    periodLabel: "Current Position",
    description: [
      "Working as an offshore development resource for a US-based multinational company.",
      "Full-stack web development and application delivery using Angular, Node.js, Express.js, and MongoDB.",
    ],
    technologies: ["Angular", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    _id: "exp-universal-plus",
    title: "Frontend Angular Developer",
    company: "Universal Plus Technologies",
    location: "Dubai, UAE",
    startDate: "2022-01-01",
    endDate: "2024-01-31",
    current: false,
    periodLabel: "January 2022 – January 2024",
    description: [
      "Angular development for scalable enterprise web applications.",
      "React and Ionic cross-platform application development.",
      "Responsive application interfaces and seamless REST API integrations.",
      "Built reusable components, services, decorators, and pipes.",
    ],
    technologies: ["Angular", "React", "Ionic", "TypeScript", "RxJS", "REST APIs"],
  },
];

export const EDUCATION_DATA = {
  degree: "Bachelor of Science in Computer Science",
  institution: "KFUEIT, Rahim Yar Khan",
  period: "2018–2022",
};

export const PHILOSOPHY_ITEMS = [
  {
    code: "01",
    title: "Clean & Maintainable Code",
    detail: "Modular TypeScript, predictable folder structure, and clear component boundaries.",
  },
  {
    code: "02",
    title: "Scalable Application Architecture",
    detail: "Feature-sliced Angular & Node.js systems built to grow without rewrites.",
  },
  {
    code: "03",
    title: "Practical Problem-Solving",
    detail: "Shipping solutions grounded in real operational constraints and user needs.",
  },
  {
    code: "04",
    title: "Responsive User Experiences",
    detail: "Interfaces that feel crisp, fast, and natural across mobile, tablet, and desktop.",
  },
  {
    code: "05",
    title: "Reliable Backend Systems",
    detail: "Validated APIs, secure authentication, and resilient database schemas.",
  },
  {
    code: "06",
    title: "Business-Focused Development",
    detail: "Every feature tied to real commercial workflows—from inventory to checkout.",
  },
  {
    code: "07",
    title: "Continuous Learning",
    detail: "Staying sharp on modern Angular reactivity, web platform APIs, and full-stack tooling.",
  },
];

export const CONTACT_DATA = {
  heading: "HAVE AN IDEA?",
  subheading: "LET’S BUILD SOMETHING MEANINGFUL.",
  email: "saud.devx@gmail.com",
  phone: "+92 303 359 0928",
  location: "Lahore, Pakistan",
  portfolioUrl: "https://saud-saeed.vercel.app",
  portfolioLabel: "saud-saeed.vercel.app",
  linkedinUrl: "https://www.linkedin.com/in/iamsaudsaeed",
  githubUrl: "https://github.com/saud-devx",
};
