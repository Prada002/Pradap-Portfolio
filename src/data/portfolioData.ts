import portraitImg from "../assets/pradap.jpg";

export type ProjectCategory = "all" | "fullstack" | "frontend" | "realtime";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  roleLabel: string;
  category: Exclude<ProjectCategory, "all">;
  period: string;
  summary: string;
  contributions: string[];
  stack: string[];
  highlightTag: string;
}

export interface SkillCategory {
  index: string;
  title: string;
  group: "frontend" | "backend" | "cloud" | "quality" | "tooling";
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Experience" | "Education";
  highlights: string[];
  isPrimary?: boolean;
}

export const PROFILE = {
  name: "PRADAP M",
  displayName: "PRADAP M",
  preloaderRoles: "FULL STACK · REACT.JS · NODE.JS · AWS",
  greeting: "HELLO, I'M",
  primaryRole: "FULL STACK DEVELOPER",
  secondaryRoles: ["REACT.JS", "NODE.JS", "TYPESCRIPT", "AWS DEPLOYMENT"],
  introLine:
    "Full Stack Developer (React.js, Node.js) with around 3 years of experience building web applications end to end — from REST APIs, role-based portals, and dynamic workflow engines to real-time WebSocket interfaces and AWS deployments.",
  aboutLeadStart: "Building web applications",
  aboutLeadItalic: "end to end",
  aboutLeadEnd: "with React.js, Next.js, TypeScript, Node.js, Express.js and MongoDB.",
  aboutBody:
    "Skilled in Redux Toolkit, Zustand, TanStack Query, web performance, AWS deployment, and clean, reusable, tested code. Experienced in collaborating with design and product teams in Git-based workflows across role-based portals, dynamic workflow engines, analytics dashboards, KYC onboarding, and real-time WebSocket interfaces.",
  location: "Chennai, Tamil Nadu",
  phone: "+91 75985 51381",
  phoneHref: "tel:+917598551381",
  email: "pradapm612@gmail.com",
  emailHref: "mailto:pradapm612@gmail.com",
  linkedinUrl: "https://linkedin.com/in/pradap-m-61628a2a8",
  linkedinDisplay: "linkedin.com/in/pradap-m-61628a2a8",
  githubUrl: "https://github.com/Prada002",
  githubDisplay: "github.com/Prada002",
  resumeUrl:
    "https://drive.google.com/file/d/1NIZKNWdnhHnFj6HOtI7XH9KJDp14G1kH/view?usp=sharing",
  formspreeEndpoint: "https://formspree.io/f/xqejppvk",
} as const;

export const MARQUEE_ITEMS = [
  "REACT.JS",
  "NEXT.JS",
  "TYPESCRIPT",
  "NODE.JS",
  "EXPRESS.JS",
  "MONGODB",
  "REDUX TOOLKIT",
  "ZUSTAND",
  "TANSTACK QUERY",
  "WEBSOCKETS",
  "AWS S3 · CLOUDFRONT",
  "EC2 · PM2 · NGINX",
  "GITHUB ACTIONS",
  "JEST TESTING",
] as const;

export const HERO_MEDIA = {
  posterSrc: portraitImg,
  posterAlt: "Pradap M — Full Stack Developer (React.js, Node.js)",
  videoSrc: "",
  hasAudio: false,
} as const;

export const ARCHITECTURE_LAYERS = [
  {
    step: "01",
    label: "Frontend",
    title: "React.js · Next.js · TypeScript",
    detail: "SSR, Design Systems & Accessible UI",
  },
  {
    step: "02",
    label: "State & Streams",
    title: "Zustand · Redux · TanStack Query",
    detail: "Axios, JWT Auth & Live WebSockets",
  },
  {
    step: "03",
    label: "Backend & Data",
    title: "Node.js · Express.js · MongoDB",
    detail: "REST API Development & Persistence",
  },
  {
    step: "04",
    label: "Cloud & CI/CD",
    title: "AWS S3 · CloudFront · EC2",
    detail: "PM2, Nginx & GitHub Actions",
  },
] as const;

export const FOCUS_AREAS = [
  {
    number: "01",
    title: "Full Stack APIs & Persistence",
    description:
      "Designing Node.js, Express.js, and MongoDB REST APIs seamlessly connected to modular React.js front ends for workflow and task management.",
  },
  {
    number: "02",
    title: "Cloud & Automated Deployment",
    description:
      "Shipping React.js builds to AWS S3 with CloudFront, hosting Node.js APIs on EC2 with PM2 and Nginx, and automating releases with GitHub Actions.",
  },
  {
    number: "03",
    title: "State, Caching & Real-Time UI",
    description:
      "Separating server-state caching from complex async workflows with TanStack Query, Zustand, Redux Toolkit, Redux Saga, and live WebSockets.",
  },
  {
    number: "04",
    title: "Performance, Quality & Testing",
    description:
      "Code splitting, memoization, error boundaries, SSR/SEO metadata, and Jest unit tests delivering reliable, accessible, cross-browser experiences.",
  },
] as const;

export const EDUCATION = {
  degree: "B.E. in Electronics and Communication Engineering",
  institution: "Hindusthan Institute of Technology",
  location: "Coimbatore, Tamil Nadu",
  period: "Jun 2019 – May 2023",
} as const;

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "realtime", label: "Real-Time" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "workflow-management",
    number: "01",
    title: "Workflow Management System",
    roleLabel: "Full Stack Developer · Codoid Innovations",
    category: "fullstack",
    period: "Mar 2025 – Jan 2026",
    highlightTag: "Full Stack · Dynamic Engine",
    summary:
      "End-to-end workflow and task platform powered by Node.js, Express.js, and MongoDB REST APIs, a dynamic object-key stage/input builder, drag-and-drop task assignment, and Recharts analytics.",
    contributions: [
      "Developed REST APIs with Node.js and Express.js, storing workflow and task data in MongoDB.",
      "Built a dynamic stage and input builder that maps form fields from object keys without hard-coded references, with drag-and-drop task assignment.",
      "Rendered large JSON payloads without blocking the main thread, using memoization, code splitting, and caching.",
      "Built a Recharts analytics dashboard tracking created, completed, reverted, and rejected tickets, including rejection reasons.",
      "Architected a modular, accessible component hierarchy and reduced unnecessary re-renders with efficient state updates.",
    ],
    stack: [
      "React.js",
      "JavaScript",
      "Zustand",
      "TanStack Query",
      "Material UI",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
  {
    id: "kyc-onboarding",
    number: "02",
    title: "KYC Onboarding Application",
    roleLabel: "Codoid Innovations Pvt Ltd",
    category: "frontend",
    period: "Jun 2026 – Oct 2026",
    highlightTag: "Verification · Async Flows",
    summary:
      "Employee onboarding application integrating 3 third-party verification APIs with resilient error fallbacks and predictable asynchronous state flows via Redux Toolkit and Redux Saga.",
    contributions: [
      "Integrated 3 third-party verification APIs (Aadhaar, PAN, and bank) to verify and auto-fill employee details.",
      "Designed onboarding workflows with error handling and fallbacks to reduce manual data-entry errors.",
      "Managed asynchronous data flows and predictable state with Redux Toolkit and Redux Saga.",
      "Built responsive, accessible screens with Material UI, Ant Design, and Bootstrap.",
    ],
    stack: [
      "React.js",
      "JavaScript",
      "Redux Toolkit",
      "Redux Saga",
      "Material UI",
      "Ant Design",
      "Bootstrap",
    ],
  },
  {
    id: "ivf-hospital",
    number: "03",
    title: "IVF Hospital Management System",
    roleLabel: "Codoid Innovations Pvt Ltd",
    category: "realtime",
    period: "Feb 2026 – May 2026",
    highlightTag: "Healthcare · Scheduling",
    summary:
      "Clinical platform featuring real-time doctor slot allocation with conflict detection, a 21-day IVF treatment calendar, pharmacy tracking, educational video sections, and reporting dashboards.",
    contributions: [
      "Built doctor scheduling with real-time slot allocation and booking conflict detection.",
      "Developed a 21-day IVF treatment calendar to track cycle progress, daily observations, and milestones.",
      "Delivered pharmacy and medication tracking, educational video sections, and reporting dashboards in a responsive, accessible Material UI interface.",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "Zustand",
      "TanStack Query",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    id: "ai-drone-control",
    number: "04",
    title: "AI Drone Monitoring Control Room",
    roleLabel: "Codoid Innovations Pvt Ltd",
    category: "realtime",
    period: "Jan 2025 – Feb 2025",
    highlightTag: "WebSockets · Maps",
    summary:
      "Desktop control-room interface streaming low-latency WebSocket telemetry updates for multi-user drone fleets, paired with Google Maps flight paths and geofencing zones.",
    contributions: [
      "Built a desktop control-room interface with low-latency telemetry updates over WebSockets for multi-user drone fleets.",
      "Integrated Google Maps to define flight paths, operational radii, and geofencing zones.",
    ],
    stack: [
      "React.js",
      "JavaScript",
      "WebSockets",
      "Zustand",
      "TanStack Query",
      "Google Maps API",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    id: "property-management",
    number: "05",
    title: "Property Management System",
    roleLabel: "Codoid Innovations Pvt Ltd",
    category: "frontend",
    period: "Dec 2023 – Dec 2024",
    highlightTag: "Multi-Portal · Design System",
    summary:
      "Multi-portal real estate application featuring 4 JWT-secured web portals, API-driven theme and logo switching, real-time work-order updates, and a cross-browser SCSS design system.",
    contributions: [
      "Developed 4 web portals with JWT-secured routes, centralized state, and API-driven theme and logo switching.",
      "Built maintenance work-order tracking with real-time status updates, plus property, tenant, and lease views using REST APIs, Axios, and TanStack Query.",
      "Created an SCSS design system for consistent cross-browser and tablet-responsive UI.",
    ],
    stack: [
      "React.js",
      "Zustand",
      "TanStack Query",
      "Redux Toolkit",
      "Axios",
      "Material UI",
      "Tailwind CSS",
      "SCSS",
    ],
  },
  {
    id: "landing-pages",
    number: "06",
    title: "Landing Pages and Websites",
    roleLabel: "Codoid Innovations Pvt Ltd",
    category: "frontend",
    period: "Next.js App Router · SSR",
    highlightTag: "SSR · SEO Performance",
    summary:
      "Four responsive, accessible landing pages crafted from design mockups with Next.js App Router server-side rendering, structured SEO metadata, skeleton loading, and optimistic UI updates.",
    contributions: [
      "Developed 4 responsive, accessible landing pages from design mockups using server-side rendering and reusable components.",
      "Improved SEO and perceived performance with structured metadata, skeleton loading, and optimistic UI updates.",
    ],
    stack: [
      "Next.js (App Router, SSR)",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "Ant Design",
    ],
  },
];

export const SKILL_FILTERS = [
  { id: "all", label: "All Categories" },
  { id: "frontend", label: "Frontend & State" },
  { id: "backend", label: "Backend & Data" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "quality", label: "Quality & Testing" },
  { id: "tooling", label: "Tools & AI" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: "01",
    title: "Languages & Core Web",
    group: "frontend",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "SCSS",
      "Responsive Web Design",
      "Cross-Browser Compatibility",
      "Accessibility",
    ],
  },
  {
    index: "02",
    title: "Backend & Databases",
    group: "backend",
    items: ["Node.js", "Express.js", "MongoDB", "REST API Development"],
  },
  {
    index: "03",
    title: "Cloud & Deployment",
    group: "cloud",
    items: [
      "AWS (S3, EC2, CloudFront)",
      "Nginx",
      "PM2",
      "GitHub Actions",
      "CI/CD Pipelines",
    ],
  },
  {
    index: "04",
    title: "Frontend",
    group: "frontend",
    items: [
      "React.js",
      "Next.js",
      "React Router",
      "React Hooks",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Ant Design",
      "Design Systems",
    ],
  },
  {
    index: "05",
    title: "State & Data",
    group: "frontend",
    items: [
      "Redux Toolkit",
      "Redux Saga",
      "Zustand",
      "TanStack Query",
      "Context API",
      "REST APIs",
      "Axios",
      "WebSockets",
    ],
  },
  {
    index: "06",
    title: "Performance & Quality",
    group: "quality",
    items: [
      "Web Performance Optimization",
      "Code Splitting",
      "Memoization",
      "Error Boundaries",
      "Server-Side Rendering",
      "SEO",
    ],
  },
  {
    index: "07",
    title: "Testing",
    group: "quality",
    items: ["Unit Testing", "Jest", "Developer Testing", "Debugging"],
  },
  {
    index: "08",
    title: "Tools & Practices",
    group: "tooling",
    items: ["Git", "Vite", "Webpack", "Postman"],
  },
  {
    index: "09",
    title: "Libraries & Integrations",
    group: "backend",
    items: ["Recharts", "Google Maps API", "JWT Authentication"],
  },
  {
    index: "10",
    title: "AI-Assisted Development",
    group: "tooling",
    items: ["Claude Code", "GitHub Copilot", "Antigravity"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "codoid-innovations",
    role: "Software Developer (Full Stack)",
    organization: "Codoid Innovations Pvt Ltd",
    location: "Chennai",
    period: "Dec 2023 – Oct 2026",
    type: "Experience",
    isPrimary: true,
    highlights: [
      "Developed REST APIs with Node.js, Express.js, and MongoDB and connected them to React.js front ends for workflow and task management.",
      "Deployed React.js builds to AWS S3 with CloudFront, and hosted Node.js APIs on EC2 using PM2 and Nginx.",
      "Automated build and deployment with GitHub Actions CI/CD pipelines.",
      "Architected scalable, role-based React.js and TypeScript applications with protected routing, dynamic theme and logo switching, and reusable component hierarchies.",
      "Designed state management with Zustand, Redux Toolkit, Redux Saga, and TanStack Query, separating server-state caching from complex asynchronous client workflows.",
      "Engineered REST API integration layers with Axios and TanStack Query, including JWT-authenticated routing, retry logic, request deduplication, and fallback states.",
      "Built real-time WebSocket data streaming with automatic reconnection and combined REST/WebSocket state synchronization.",
      "Improved web performance with code splitting, useMemo, React.memo, intelligent caching, and removal of unused dependencies to reduce re-renders and bundle size.",
      "Implemented input validation, React error boundaries, and clear user-facing error feedback to prevent uncaught runtime failures.",
      "Performed developer testing and wrote unit tests with Jest for React components to catch regressions before release.",
    ],
  },
  {
    id: "hindusthan-education",
    role: "B.E. in Electronics and Communication Engineering",
    organization: "Hindusthan Institute of Technology",
    location: "Coimbatore, Tamil Nadu",
    period: "Jun 2019 – May 2023",
    type: "Education",
    isPrimary: false,
    highlights: [
      "Graduated with a Bachelor of Engineering in Electronics and Communication Engineering.",
    ],
  },
];

export const NAV_ITEMS = [
  { id: "about", label: "About", index: "01" },
  { id: "work", label: "Work", index: "02" },
  { id: "skills", label: "Skills", index: "03" },
  { id: "experience", label: "Experience", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
] as const;
