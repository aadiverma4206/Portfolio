import {
  Code2,
  Cpu,
  Database,
  Layers,
  MonitorSmartphone,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type StatItem = {
  label: string;
  value: string;
};

export type EducationItem = {
  degree: string;
  institution: string;
  year: string;
  score: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

export type ProjectItem = {
  title: string;
  badge: string;
  org: string;
  description: string;
  stack: string[];
};

export type SkillCategory = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
};

export type ShowcaseItem = {
  id: string;
  kind: "website" | "app";
  title: string;
  subtitle: string;
  urlOrPlatform: string;
  metric: string;
  image: string;
  stack: string[];
};

export const HERO_PILLS = [
  "asp.net core mvc",
  "flutter",
  "react.js",
  "node.js",
];

export const ABOUT_STATS: StatItem[] = [
  { label: "Years of hands-on experience", value: "2+" },
  { label: "Web & mobile projects delivered", value: "11+" },
  { label: "Govt & private organizations", value: "5+" },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "M.Sc. in Information Technology",
    institution: "PRSU, School of Studies in Computer Science and IT",
    year: "2026",
    score: "83.59%",
  },
  {
    degree: "B.Sc. in Information Technology",
    institution: "PRSU, GNSCR",
    year: "2024",
    score: "74.22%",
  },
];

export const CERTIFICATIONS: string[] = [
  "Botivate Services LLP — 1+ Year (Work)",
  "NIC Chhattisgarh Internship — 6 Months",
  "Adyant Softech Internship — 6 Months",
  "Flutter Development — Tutedude, Swayam",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "Botivate Services LLP",
    period: "1+ Year Experience",
    highlights: [
      "Built and shipped production web & mobile applications including Frog Planner (Apple Store, PlayStore & Web) and Zold Gold (PlayStore & Web).",
      "Developed live football & sports platforms: Leather Development System (ASP.NET Core MVC, Razor), FIFA All Stars (React 19, Three.js, Framer Motion, Zustand), and Pickle Play (React, Node.js, MySQL).",
      "Implemented socket integration, OTP & JWT authentication, payment integration, location-based maps, and role-based dashboards (Players, Managers, Admins, Super Admins).",
    ],
  },
  {
    role: "Mobile & Full Stack Developer",
    company: "State Centre (NIC), Raipur, C.G.",
    period: "6 Months Internship",
    highlights: [
      "Developed a Drug Tracking System (Mobile App & Website) using Flutter, Node.js, Express.js, and MySQL.",
      "Built a Database Description Management System using Angular, Node.js, and MySQL with responsive UI and REST APIs.",
      "Implemented JWT-based authentication, secure API communication, and used Git, Swagger, Postman, Railway, and Render for testing, docs, and deployment.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Government & Academic Projects (Scholarship, Tutedude, PRSU)",
    period: "Project Experience",
    highlights: [
      "Developed a Post Matric Scholarship System using ASP.NET Core MVC, Razor Views, and MySQL with JWT authentication and Admin/Student role-based access.",
      "Built an E-Commerce Mobile Application (Tutedude) and PRSU Tour Mobile Application (PRSU Raipur) using Flutter, Firebase, and Node.js with AI features and location-based services.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Frog Planner App",
    badge: "Live • Apple Store, PlayStore & Web",
    org: "Botivate Services LLP",
    description:
      "Cross-platform To-Do and task management application built with Flutter, React, Node.js, and PostgreSQL featuring REST API integration and responsive UI.",
    stack: ["Flutter", "React", "Node.js", "PostgreSQL"],
  },
  {
    title: "Zold App (Zold Gold)",
    badge: "Live • PlayStore & Web",
    org: "Botivate Services LLP",
    description:
      "Mobile application with real-time socket integration, OTP authentication, payment gateway, location-based maps, and secure role-based access control.",
    stack: ["Flutter", "React", "TypeScript", "Prisma", "Supabase"],
  },
  {
    title: "Leather Development System",
    badge: "Live • Web Application",
    org: "Botivate Services LLP",
    description:
      "Football management web application with role-based dashboards for Players, Managers, Admins, and Super Admins, plus database-driven workflows.",
    stack: ["ASP.NET Core MVC", "Razor", "C#", "SQL"],
  },
  {
    title: "FIFA All Stars",
    badge: "Live • 3D Web Application",
    org: "Botivate Services LLP",
    description:
      "Interactive football & club management platform integrating Three.js, React Three Fiber, Framer Motion, Zustand, and React Router v7 with role-based dashboards.",
    stack: ["React 19", "Vite", "Tailwind CSS", "Three.js", "Zustand"],
  },
  {
    title: "Pickle Play Web Application",
    badge: "Live • Web Application",
    org: "Botivate Services LLP",
    description:
      "Court management web application featuring court booking, scheduling, REST APIs, and database-driven management workflows.",
    stack: ["React", "Node.js", "MySQL", "REST APIs"],
  },
  {
    title: "Rigga Rewards Mobile App",
    badge: "Mobile Application",
    org: "Botivate Services LLP",
    description:
      "Rewards mobile application featuring user authentication, REST API integration, and comprehensive rewards management workflows.",
    stack: ["Flutter", "Node.js", "REST APIs"],
  },
  {
    title: "Drug Tracking System",
    badge: "Mobile App & Website",
    org: "State Centre (NIC), Raipur, C.G.",
    description:
      "End-to-end drug tracking mobile app and web portal with JWT authentication, secure API communication, Swagger documentation, and Railway/Render deployment.",
    stack: ["Flutter", "Node.js", "Express.js", "MySQL", "JWT"],
  },
  {
    title: "Database Description Management System",
    badge: "Web Application",
    org: "State Centre (NIC), Raipur, C.G.",
    description:
      "Database management web application engineered with Angular, Node.js, and MySQL featuring REST APIs, database operations, and responsive UI.",
    stack: ["Angular", "Node.js", "MySQL", "REST APIs"],
  },
  {
    title: "Post Matric Scholarship System",
    badge: "Web Application",
    org: "Government Project",
    description:
      "Scholarship management portal built with ASP.NET Core MVC, Razor Views, and MySQL featuring JWT authentication and Admin/Student role-based access.",
    stack: ["ASP.NET Core MVC", "Razor Views", "MySQL", "JWT"],
  },
  {
    title: "E-Commerce Mobile Application",
    badge: "Mobile Application",
    org: "Tutedude",
    description:
      "Full-featured e-commerce mobile application with product management, user authentication, and REST API integration.",
    stack: ["Flutter", "Firebase", "Node.js", "REST APIs"],
  },
  {
    title: "PRSU Tour Mobile Application",
    badge: "Mobile Application",
    org: "PRSU Raipur, C.G.",
    description:
      "Tour management mobile application integrating AI features with REST APIs, authentication, and location-based services.",
    stack: ["Flutter", "Firebase", "Node.js", "AI / Maps"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    icon: Code2,
    items: ["C#", "JavaScript", "TypeScript", "Java", "Python"],
  },
  {
    title: "Frontend & Mobile",
    icon: MonitorSmartphone,
    items: ["Razor", "Angular", "React.js", "Flutter", "Ionic", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    items: [
      "Node.js",
      "Express.js",
      ".NET Core MVC",
      "REST APIs",
      "JWT",
      "Swagger",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["MySQL", "MariaDB", "PgSql", "Firebase", "Supabase", "Redis"],
  },
  {
    title: "Libraries & ORM",
    icon: Layers,
    items: ["Entity Framework Core", "LINQ", "Axios", "bcrypt.js", "Prisma"],
  },
  {
    title: "Tools & Cloud Platforms",
    icon: Wrench,
    items: [
      "Visual Studio",
      "Git",
      "Postman",
      "VS Code",
      "Android Studio",
      "Docker",
      "GitHub",
      "GCP",
      "AWS",
      "Render",
      "Vercel",
    ],
  },
  {
    title: "AI Tools",
    icon: Cpu,
    items: ["OpenAI Codex", "Claude", "Google Gemini", "Antigravity"],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    handle: "github.com/aadiverma4206",
    href: "https://github.com/aadiverma4206",
  },
  {
    label: "LinkedIn",
    handle: "in/aadiverma4206",
    href: "https://www.linkedin.com/in/aadiverma4206",
  },
  {
    label: "X (Twitter)",
    handle: "@aadiverma4206",
    href: "https://x.com/aadiverma4206",
  },
  {
    label: "Instagram",
    handle: "aadiverma4206",
    href: "https://instagram.com/aadiverma4206",
  },
  {
    label: "Facebook",
    handle: "aadiverma4206",
    href: "https://facebook.com/aadiverma4206",
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "fifa-web",
    kind: "website",
    title: "FIFA All Stars",
    subtitle: "3D Football & Club Management Portal",
    urlOrPlatform: "fifa-all-stars.app",
    metric: "3D WebGL • 4 Roles",
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=80",
    stack: ["React 19", "Three.js", "Tailwind CSS"],
  },
  {
    id: "pickle-web",
    kind: "website",
    title: "Pickle Play",
    subtitle: "Court Booking & Scheduling Web App",
    urlOrPlatform: "pickleplay.live",
    metric: "Live Slot Booking",
    image:
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=900&q=80",
    stack: ["React", "Node.js", "MySQL"],
  },
  {
    id: "leather-web",
    kind: "website",
    title: "Leather Development System",
    subtitle: "Role-Based Football Admin Dashboard",
    urlOrPlatform: "lds-portal.in",
    metric: "RBAC • Live Portal",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    stack: ["ASP.NET Core MVC", "Razor", "SQL"],
  },
  {
    id: "scholarship-web",
    kind: "website",
    title: "Post Matric Scholarship",
    subtitle: "Govt Student & Admin Portal (JWT + RBAC)",
    urlOrPlatform: "scholarship.gov.in",
    metric: "JWT Auth • MySQL",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    stack: ["ASP.NET Core MVC", "MySQL", "JWT"],
  },
  {
    id: "frog-app",
    kind: "app",
    title: "Frog Planner",
    subtitle: "Daily Task & Productivity iOS / Android App",
    urlOrPlatform: "App Store & Play Store",
    metric: "Live on Stores",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=700&q=80",
    stack: ["Flutter", "Node.js", "PostgreSQL"],
  },
  {
    id: "zold-app",
    kind: "app",
    title: "Zold Gold",
    subtitle: "Real-Time FinTech, OTP & Maps Mobile UI",
    urlOrPlatform: "Play Store & Web",
    metric: "Sockets • Payments",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=700&q=80",
    stack: ["Flutter", "TypeScript", "Supabase"],
  },
  {
    id: "rigga-app",
    kind: "app",
    title: "Rigga Rewards",
    subtitle: "Customer Loyalty & Rewards Mobile UI",
    urlOrPlatform: "iOS & Android",
    metric: "Rewards Engine",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=80",
    stack: ["Flutter", "Node.js", "REST APIs"],
  },
  {
    id: "prsu-app",
    kind: "app",
    title: "PRSU Tour AI",
    subtitle: "Smart Location & AI Tour Guide App",
    urlOrPlatform: "PRSU Raipur",
    metric: "AI + Geo Maps",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=700&q=80",
    stack: ["Flutter", "Firebase", "AI + Maps"],
  },
  {
    id: "drug-app",
    kind: "app",
    title: "Drug Tracking System",
    subtitle: "NIC Healthcare Supply & Tracking App",
    urlOrPlatform: "NIC Chhattisgarh",
    metric: "Govt NIC • JWT",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80",
    stack: ["Flutter", "Express.js", "MySQL"],
  },
  {
    id: "ecom-app",
    kind: "app",
    title: "ShopFlow Mobile",
    subtitle: "Modern E-Commerce Shopping Experience",
    urlOrPlatform: "Tutedude",
    metric: "Cart & Auth Flow",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=700&q=80",
    stack: ["Flutter", "Firebase", "Node.js"],
  },
];
