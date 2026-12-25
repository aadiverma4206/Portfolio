/**
 * All site copy lives here: the only file to edit when things change.
 * Populated from Aditya Kumar's resume and profile links.
 */

export type Doodle =
  | "plane"
  | "phone"
  | "chart"
  | "leaf"
  | "spark"
  | "cup"
  | "laptop"
  | "pencil";

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year?: string;
  blurb: string;
  description: string;
  role: string;
  stack: string[];
  github?: string;
  live?: string;
  image?: string;
  /** Optional squarer crop for the small cover frames (cards). Falls back to image. */
  thumb?: string;
  /** CSS object-position for the cover screenshot (default "center top"). */
  focus?: string;
  /** Background of the cover card. */
  tone: string;
  /** Ink colour used on top of the tone. */
  ink: string;
  doodle: Doodle;
  sections: { heading: string; body: string }[];
};

export type Job = {
  company: string;
  role: string;
  when: string;
  where?: string;
  blurb: string;
  tags: string[];
  tone: string;
  ink: string;
  doodle: Doodle;
  polaroids: { caption: string; doodle: Doodle; tone: string }[];
};

export const site = {
  name: "Aditya",
  fullName: "Aditya Kumar",
  handle: "Aadi",
  role: "Full Stack Developer",
  tagline:
    "I build secure, scalable web and mobile applications with ASP.NET Core MVC, Flutter, React, Angular, Node.js, Express.js, and MySQL — from role-based systems to responsive interfaces.",
  location: "Raipur, Chhattisgarh",
  timezone: "Asia/Kolkata",
  email: "aadiverma4206@gmail.com",
  phone: "+91 9754313585",
  url: "https://aadiverma4206.vercel.app",
  available: true,
  calUrl: "mailto:aadiverma4206@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/aadiverma4206" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aadiverma4206/" },
    { label: "X / Twitter", href: "https://x.com/aadiverma4206" },
    { label: "Instagram", href: "https://instagram.com/aadiverma4206" },
    { label: "Reddit", href: "https://www.reddit.com/user/aadiverma4206/" },
    { label: "Facebook", href: "https://facebook.com/aadiverma4206" },
    { label: "YouTube", href: "https://www.youtube.com/@aadiverma4206" },
    { label: "Snapchat", href: "https://www.snapchat.com/add/aadiverma4206" },
    { label: "Portfolio", href: "https://aadiverma4206.vercel.app" },
  ],
  stitchStory: [
    { shape: "face", title: "Hi, it’s me.", note: "a full-stack developer from Raipur" },
    { shape: "pencil", title: "I sketch.", note: "every system starts with a clear architecture" },
    { shape: "laptop", title: "I build.", note: "Flutter, React & Angular up front, .NET & Node behind it" },
    { shape: "cup", title: "I sip chai.", note: "lots of it. It’s load-bearing" },
    { shape: "plane", title: "I ship.", note: "live apps across web, Play Store & App Store" },
  ] as const,
};

export const projects: Project[] = [
  {
    slug: "zold-app",
    title: "Zold App",
    kind: "Mobile",
    year: "2026",
    blurb: "Zold Gold mobile & web app live on Play Store, with real-time sockets and OTP auth.",
    description:
      "A production gold-commerce mobile and web application built at Botivate Services LLP using Flutter, React, TypeScript, Prisma, and Supabase — featuring real-time socket updates, OTP authentication, payment integration, and location-based maps.",
    role: "Full Stack Developer · Botivate",
    stack: ["Flutter", "React", "TypeScript", "Prisma", "Supabase"],
    github: "https://github.com/aadiverma4206",
    live: "https://zold.in/",
    tone: "#E5322B",
    ink: "#FFF7F2",
    doodle: "phone",
    sections: [
      {
        heading: "What it is",
        body: "Zold App (Zold Gold) is a live mobile and web platform on Google Play Store designed for seamless gold transactions, account management, and location-aware services.",
      },
      {
        heading: "What I built",
        body: "Built the Flutter and React client modules in TypeScript with Prisma and Supabase, implementing real-time socket integration, OTP authentication, secure role-based access control, payment flows, home modules, and map functionality.",
      },
      {
        heading: "Performance & APIs",
        body: "Integrated REST APIs and optimized client-side state and data fetching for smooth performance across mobile and web.",
      },
    ],
  },
  {
    slug: "all-stars-arena",
    title: "All Stars Arena",
    kind: "Web",
    year: "2026",
    blurb: "3D-enhanced football club management platform with role-based dashboards.",
    description:
      "A live football management web application built at Botivate Services LLP with React 19, Vite, Tailwind CSS, Three.js, React Three Fiber, Framer Motion, Zustand, and React Router v7.",
    role: "Full Stack Developer · Botivate",
    stack: ["React 19", "Vite", "Tailwind CSS", "Three.js", "Zustand", "Framer Motion"],
    github: "https://github.com/aadiverma4206",
    live: "https://allstarsarenaweb.vercel.app/",
    tone: "#2B3BE6",
    ink: "#F6F4EF",
    doodle: "spark",
    sections: [
      {
        heading: "What it is",
        body: "All Stars Arena is a live football management web platform supporting complete club operations and multi-tier role workflows for Players, Managers, Admins, and Super Admins.",
      },
      {
        heading: "What I built",
        body: "Engineered role-based dashboards and club management workflows using React 19, Vite, Tailwind CSS, Zustand, and React Router v7.",
      },
      {
        heading: "Interactive visuals",
        body: "Integrated Three.js, React Three Fiber, and Framer Motion to bring interactive 3D visuals and fluid transitions into the experience.",
      },
    ],
  },
  {
    slug: "auto-rocket",
    title: "Auto Rocket",
    kind: "Full-stack",
    year: "2026",
    blurb: "AI-powered business automation platform unifying CRM, inventory, HRMS, and MIS workflows.",
    description:
      "An AI-powered business automation and operations platform built at Botivate Services LLP, connecting 20+ modules—from CRM, procurement, and inventory to production, HRMS, task delegation, and live MIS dashboards.",
    role: "Full Stack Developer · Botivate",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "AI Agents", "REST APIs"],
    github: "https://github.com/aadiverma4206",
    live: "https://www.autorocket.in/",
    tone: "#161616",
    ink: "#F6F4EF",
    doodle: "plane",
    sections: [
      {
        heading: "What it is",
        body: "Auto Rocket is an integrated business automation platform designed for growing teams and manufacturers to replace scattered spreadsheets with connected workflows across sales, procurement, store inventory, production, and HR.",
      },
      {
        heading: "What I built",
        body: "Built full-stack modules, role-based director and operations dashboards, automated follow-ups, task delegation flows, and AI-assisted workflows backed by clean REST APIs and relational schemas.",
      },
    ],
  },
  {
    slug: "drug-tracking-system",
    title: "Drug Tracking System",
    kind: "Full-stack",
    year: "2026",
    blurb: "Live government mobile app & website for inventory, stock, sales, and inspections.",
    description:
      "Developed for NIC State Centre Mantralay, Raipur C.G. — a live Drug Tracking System across mobile and web built with Flutter, Node.js, Express.js, and MySQL.",
    role: "Mobile App Developer · NIC Raipur",
    stack: ["Flutter", "Node.js", "Express.js", "MySQL", "JWT", "Swagger"],
    github: "https://github.com/aadiverma4206",
    tone: "#D9F0D3",
    ink: "#13361C",
    doodle: "laptop",
    sections: [
      {
        heading: "The scope",
        body: "Built at NIC State Centre Mantralay, Raipur C.G. to digitize and monitor drug distribution across inventory, stock, invoices, sales, and inspection workflows.",
      },
      {
        heading: "What I built",
        body: "Developed the Flutter mobile app and secure RESTful APIs in Node.js, Express.js, and MySQL with JWT-based authentication and encrypted API communication.",
      },
      {
        heading: "Testing & deployment",
        body: "Used Git, Swagger, Postman, Railway, and Render for API documentation, end-to-end testing, and deployment.",
      },
    ],
  },
  {
    slug: "frog-planner",
    title: "Frog Planner",
    kind: "Mobile",
    year: "2026",
    blurb: "Cross-platform To-Do & task management app live on Apple Store, Play Store & Web.",
    description:
      "A cross-platform productivity and task management application built at Botivate Services LLP using Flutter, React, Node.js, and PostgreSQL.",
    role: "Full Stack Developer · Botivate",
    stack: ["Flutter", "React", "Node.js", "PostgreSQL", "REST APIs"],
    github: "https://github.com/aadiverma4206",
    live: "https://www.frogplanner.in/",
    tone: "#F2C94C",
    ink: "#111111",
    doodle: "pencil",
    sections: [
      {
        heading: "What it is",
        body: "Frog Planner is a live To-Do and productivity app available across Apple App Store, Google Play Store, and the web.",
      },
      {
        heading: "What I built",
        body: "Built core task management features, responsive UI across Flutter and React, and reliable REST API integration backed by Node.js and PostgreSQL.",
      },
    ],
  },
  {
    slug: "post-matric-scholarship",
    title: "Post Matric Scholarship",
    kind: "Full-stack",
    year: "2025",
    blurb: "Role-based scholarship portal built with ASP.NET Core MVC, Razor Views, and MySQL.",
    description:
      "A full-stack scholarship management system built using ASP.NET Core MVC, Razor Views, and MySQL, featuring JWT authentication and dedicated role-based access for Admin and Student users.",
    role: "Full Stack Developer",
    stack: ["ASP.NET Core MVC", "C#", "Razor", "MySQL", "JWT", "Entity Framework Core"],
    github: "https://github.com/aadiverma4206",
    tone: "#DCE3FF",
    ink: "#111111",
    doodle: "plane",
    sections: [
      {
        heading: "What it is",
        body: "A web portal designed to manage student scholarship applications, verification, and administrative approvals.",
      },
      {
        heading: "What I built",
        body: "Implemented the application using ASP.NET Core MVC, Razor Views, and MySQL, with JWT authentication and strict role-based access control for Admin and Student accounts.",
      },
    ],
  },
];

export const jobs: Job[] = [
  {
    company: "Botivate Services LLP",
    role: "Full Stack Developer",
    when: "2025 – Present",
    where: "1+ Year",
    blurb:
      "Shipped live web and mobile products including Zold App (App Store, Play Store & Web), Frog Planner (App Store, Play Store & Web), All Stars Arena (App Store, Play Store & Web), Smash Up India (App Store & Play Store), Auto Rocket, Leather Development System, and Rigga Rewards — spanning React 19, Three.js, Flutter, ASP.NET Core MVC, Node.js, PostgreSQL, Prisma, and Supabase.",
    tags: ["Flutter", "React 19", "ASP.NET Core MVC", "Node.js", "PostgreSQL", "Supabase", "Three.js"],
    tone: "#2B3BE6",
    ink: "#F6F4EF",
    doodle: "laptop",
    polaroids: [
      { caption: "live on stores", doodle: "phone", tone: "#DCE3FF" },
      { caption: "3D & dashboards", doodle: "spark", tone: "#F4E7C5" },
      { caption: "full-stack APIs", doodle: "chart", tone: "#E7E3DA" },
    ],
  },
  {
    company: "NIC State Centre Mantralay, Raipur C.G.",
    role: "Mobile & Web Developer",
    when: "Jan 2026 – July 2026",
    where: "6 Months Internship",
    blurb:
      "Built the live Drug Tracking System (Mobile App & Website) with Flutter, Node.js, Express.js, and MySQL, plus the Database Description Management System using Ionic, Angular, Node.js, Bootstrap, and MySQL with JWT auth, Swagger, and Render/Railway deployments.",
    tags: ["Flutter", "Angular", "Ionic", "Node.js", "Express.js", "MySQL", "JWT", "Swagger"],
    tone: "#D9F0D3",
    ink: "#13361C",
    doodle: "leaf",
    polaroids: [
      { caption: "NIC Raipur", doodle: "laptop", tone: "#D9F0D3" },
      { caption: "secure APIs", doodle: "pencil", tone: "#E7E3DA" },
      { caption: "deployed live", doodle: "plane", tone: "#DCE3FF" },
    ],
  },
  {
    company: "Adyant Softech · Tutedude · PRSU",
    role: "Full Stack & Flutter Developer",
    when: "July 2025 – December 2025",
    where: "Internship & Projects",
    blurb:
      "Completed a 6-month internship at Adyant Softech alongside Flutter certification and built mobile applications including an E-Commerce Mobile App (Tutedude) and the PRSU Tour Mobile App with Flutter, Firebase, Node.js, AI features, and location-based services.",
    tags: ["Flutter", "Firebase", "Node.js", "REST APIs", "AI Integration", "Location Services"],
    tone: "#FF6B3D",
    ink: "#111111",
    doodle: "pencil",
    polaroids: [
      { caption: "flutter apps", doodle: "phone", tone: "#FFE1D6" },
      { caption: "AI + maps", doodle: "spark", tone: "#E7E3DA" },
      { caption: "firebase", doodle: "cup", tone: "#DCE3FF" },
    ],
  },
];

export const education = [
  {
    kind: "degree",
    title: "M.Sc. in Information Technology",
    short: "M.Sc",
    place: "PRSU, School of Studies in Computer Science and IT · 83.59%",
    when: "2024 – 2026",
  },
  {
    kind: "degree",
    title: "B.Sc. in Information Technology",
    short: "B.Sc",
    place: "PRSU, GNSCR · 74.22%",
    when: "2022 – 2024",
  },
  { kind: "cert", title: "Full Stack Development (Work Experience)", short: "1+ YR", place: "Botivate Services LLP", when: "1+ Year" },
  { kind: "cert", title: "Government IT Internship", short: "NIC", place: "NIC Chhattisgarh", when: "6 Months" },
  { kind: "cert", title: "Software Development Internship", short: "INTERN", place: "Adyant Softech", when: "6 Months" },
  { kind: "cert", title: "Flutter Development Certification", short: "FLUTTER", place: "Tutedude, Swayam", when: "Certified" },
  { kind: "cert", title: "Technical & Programming Certification", short: "SWAYAM", place: "Swayam, Tutedude", when: "Certified" },
] as const;

export type StackGroup = {
  label: string;
  note: string;
  doodle: Doodle;
  items: string[];
  /** Still learning / AI-assisted workflows: drawn with a dashed outline. */
  exploring?: boolean;
};

export const stack: StackGroup[] = [
  {
    label: "Frontend & Mobile",
    note: "web & mobile interfaces",
    doodle: "pencil",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Angular",
      "Flutter",
      "Ionic",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "Razor",
      "Vite",
      "Three.js",
      "Framer Motion",
      "Zustand",
    ],
  },
  {
    label: "Backend & APIs",
    note: "servers, auth & real-time",
    doodle: "laptop",
    items: ["Node.js", "Express.js", "ASP.NET Core MVC", "C#", "Java", "Python", "REST APIs", "JWT", "Swagger", "Socket.io"],
  },
  {
    label: "Databases & ORMs",
    note: "relational, NoSQL & caches",
    doodle: "chart",
    items: ["MySQL", "PostgreSQL", "MariaDB", "MongoDB", "Firebase", "Supabase", "Redis", "Prisma", "Entity Framework Core", "LINQ"],
  },
  {
    label: "Tools & Platforms",
    note: "build, test & deploy",
    doodle: "cup",
    items: ["Git", "GitHub", "Docker", "Postman", "VS Code", "Visual Studio", "Android Studio", "AWS", "GCP", "Vercel", "Render", "Railway", "Jira"],
  },
  {
    label: "AI & Libraries",
    note: "AI workflows & utilities",
    doodle: "spark",
    exploring: true,
    items: ["Google Gemini", "Claude", "OpenAI Codex", "Antigravity", "Axios", "Mongoose", "bcrypt.js"],
  },
];

export type SiteInfo = typeof site;
export type EducationItem = (typeof education)[number];

/** Flat list, for places that just need the names. */
export const skills = stack.flatMap((g) => g.items);
