export const CONTACT = {
  email: "maulikparmar2806@gmail.com",
  linkedin: "https://www.linkedin.com/in/maulik-parmar-126229266",
  linkedinHandle: "/in/maulik-parmar-126229266",
  base: "Ahmedabad, Gujarat, India",
  timeZone: "Asia/Kolkata",
  responseTime: "< 24h",
  availability: "Available for Freelance & Contract",
} as const;

export type ContactFactIcon = "location" | "globe" | "chat";

export interface ContactFact {
  icon: ContactFactIcon;
  label: string;
  value: string;
}

export const CONTACT_FACTS: ContactFact[] = [
  { icon: "location", label: "Location", value: CONTACT.base },
  { icon: "globe", label: "Working style", value: "Remote-first · async-friendly" },
  { icon: "chat", label: "Languages", value: "English · Hindi · Gujarati" },
];

export const RESUME = {
  href: "/Maulik-Parmar-Resume.pdf",
  fileName: "Maulik-Parmar-Resume.pdf",
} as const;

export interface Experience {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  impact: string[];
  tech: string[];
}

export type ProjectIcon = "spark" | "scale" | "document" | "chat" | "book" | "search" | "mic";

export interface Project {
  title: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  keyFeatures: string[];
  stack: string[];
  icon: ProjectIcon;
}

export interface Stat {
  value: string;
  label: string;
  key: string;
}

export const EXPERIENCE: Experience[] = [
  {
    company: "Cilans Systems Pvt. Ltd.",
    role: "Software Engineer",
    period: "2025 – Present",
    current: true,
    impact: [
      "Develop scalable backend services and microservices for production applications using Python-based frameworks.",
      "Design secure, reliable APIs that support authentication, data processing and communication between services.",
      "Integrate AI and LLM capabilities into applications to automate workflows and enhance product functionality.",
      "Deploy and manage applications on AWS and Azure, integrating backend systems with compute, storage and managed database services.",
      "Enhance application performance and reliability through optimization, logging and robust error handling.",
    ],
    tech: ["Python", "Django", "FastAPI", "AWS", "Azure", "PostgreSQL", "LLM"],
  },
  {
    company: "Emerging 5",
    role: "Software Engineer Intern",
    period: "2024 – 2025",
    impact: [
      "Developed backend APIs and business logic for core application modules using Java and Spring Boot.",
      "Improved data access by integrating relational databases and optimizing queries.",
      "Collaborated with frontend teams to build user interface components.",
    ],
    tech: ["Java", "Spring Boot", "MySQL", "React", "REST APIs"],
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Deepbot",
    category: "Telegram Bot & Blockchain Integration",
    summary: "Telegram bot with a Django REST Framework backend that reads blockchain smart contract data.",
    problem: "Users need a convenient way to use blockchain features through a familiar messaging app.",
    solution:
      "Built the Telegram interface in Python, the backend with Django REST Framework, and smart contract reads in Python.",
    highlights: ["Telegram bot interface", "REST API backend", "Smart contract data reads"],
    keyFeatures: [
      "Telegram bot interface",
      "Django REST Framework APIs",
      "Smart contract data reads",
      "Backend-to-blockchain communication",
    ],
    stack: ["Python", "DRF", "Telegram Bot", "Smart Contracts"],
    icon: "chat",
  },
  {
    title: "GranthAI",
    category: "AI-Powered Knowledge Platform",
    summary: "Digital book management with AI-powered search and question answering.",
    problem: "Large collections of books and knowledge resources are time-consuming to manage and search.",
    solution:
      "A knowledge platform that combines digital book management with intelligent retrieval and question answering.",
    highlights: ["RAG-based question answering", "Intelligent knowledge retrieval", "Subscription payments"],
    keyFeatures: [
      "AI-powered question answering",
      "Retrieval-Augmented Generation (RAG)",
      "Document and knowledge retrieval",
      "Digital book management",
      "Secure user authentication",
      "Payment and subscription integration",
    ],
    stack: ["Python", "DRF", "AI / LLM", "RAG", "Azure", "Razorpay"],
    icon: "spark",
  },
  {
    title: "RFP AI",
    category: "AI-Powered Proposal Automation",
    summary: "AI-assisted backend for RFP analysis and Statement of Work drafting.",
    problem: "Reviewing RFPs and preparing Statements of Work involves repetitive manual effort.",
    solution: "An asynchronous workflow for document processing, SOW generation and question answering.",
    highlights: [
      "AI-powered question answering",
      "Automated SOW generation",
      "Asynchronous processing with status tracking",
    ],
    keyFeatures: [
      "RFP document processing",
      "Automated SOW generation",
      "AI-powered question answering",
      "Background job scheduling",
      "Task status tracking",
      "Document storage",
    ],
    stack: ["Python", "FastAPI", "AI / LLM", "PostgreSQL", "AWS"],
    icon: "document",
  },
  {
    title: "Converso",
    category: "AI-Powered Qualitative Research",
    summary: "AI-assisted interviews that turn participant responses into insights.",
    problem: "Running and analyzing many qualitative interviews requires significant manual effort.",
    solution: "A research platform that simplifies interviews, automates workflows and helps teams derive insights.",
    highlights: [
      "Voice and text interviews",
      "Adaptive follow-up questions",
      "AI-generated summaries and insights",
    ],
    keyFeatures: [
      "AI-powered interview creation",
      "Voice and text interviews",
      "Automated interview workflows",
      "Adaptive follow-up questions",
      "Interview transcription",
      "AI-generated summaries and insights",
      "Participant management",
    ],
    stack: ["FastAPI", "AI / LLM", "Voice AI", "DynamoDB", "AWS", "Razorpay", "Workflow Automation"],
    icon: "mic",
  },
  {
    title: "Vigat",
    category: "Digital Manuscript Discovery",
    summary: "One searchable catalogue for manuscripts across multiple collections.",
    problem: "Manuscript information is scattered across libraries, institutions and private collections.",
    solution: "A searchable platform that helps researchers find manuscripts, their locations and collections.",
    highlights: ["Centralized catalogue", "Natural language search", "Location and collection-based discovery"],
    keyFeatures: [
      "Centralized manuscript catalogue",
      "Structured search",
      "AI-powered natural language search",
      "Discovery across collections",
      "Location and collection-based discovery",
      "Support for research and preservation",
    ],
    stack: ["Python", "DRF", "AI / LLM", "NLP", "Azure"],
    icon: "search",
  },
  {
    title: "SEL Legal",
    category: "Legal Case Management",
    summary: "Secure APIs for managing legal cases and user assignments.",
    problem: "Cases, assignments and related information are hard to organize without a central system.",
    solution: "Structured, secure APIs for cases, user assignments and case information.",
    highlights: ["Multi-user case assignment", "Dynamic assignment updates", "JWT-based authentication"],
    keyFeatures: [
      "Legal case management APIs",
      "Multi-user case assignment",
      "Dynamic assignment updates",
      "User management",
      "JWT-based authentication",
      "Structured case and user responses",
    ],
    stack: ["Python", "Django", "PostgreSQL"],
    icon: "scale",
  },
  {
    title: "Ask Buddhisagarji",
    category: "Spiritual Knowledge Platform",
    summary: "Online access to spiritual literature and Buddhisagarji's teachings.",
    problem: "Literature and information about the teachings are spread across different sources.",
    solution: "A digital platform that makes this knowledge and related resources accessible online.",
    highlights: ["Digital literature", "Information about Buddhisagarji", "Centralized content discovery"],
    keyFeatures: [
      "Online spiritual knowledge access",
      "Digital literature and resources",
      "Information about Buddhisagarji",
      "Centralized content discovery",
    ],
    stack: ["Python", "Azure"],
    icon: "book",
  },
];

export const STATS: Stat[] = [
  { value: "2+", label: "Years building software", key: "experience" },
  { value: `${PROJECTS.length}+`, label: "Production projects", key: "projects" },
  { value: "10+", label: "Technologies in daily use", key: "stack" },
];

/** Personal mini-quote shown in place of the education stat card. */
export const MINDSET_QUOTE = "Curiosity is my second degree.";

export type AboutLineKind = "heading" | "text" | "bullet" | "blank";

export interface AboutLine {
  kind: AboutLineKind;
  text?: string;
}

export const ABOUT_LINES: AboutLine[] = [
  { kind: "heading", text: "# whoami" },
  { kind: "blank" },
  { kind: "text", text: "Software engineer focused on backend systems: APIs, data," },
  { kind: "text", text: "and the cloud infrastructure that keeps them reliable." },
  { kind: "blank" },
  { kind: "heading", text: "## currently" },
  { kind: "bullet", text: "Building scalable backend services and APIs in Python" },
  { kind: "bullet", text: "Shipping on AWS and Azure with Docker and CI/CD pipelines" },
  { kind: "bullet", text: "Integrating LLMs and RAG into production workflows" },
];

export type TagIconName =
  | "server"
  | "cloud"
  | "api"
  | "pipeline"
  | "database"
  | "container"
  | "microservices"
  | "ai"
  | "security"
  | "scale";

export interface GeneralTag {
  label: string;
  icon: TagIconName;
}

export const GENERAL_TAGS: GeneralTag[] = [
  { label: "Backend Architecture", icon: "server" },
  { label: "Cloud Infrastructure", icon: "cloud" },
  { label: "API Engineering", icon: "api" },
  { label: "DevOps & CI/CD", icon: "pipeline" },
  { label: "Database Design", icon: "database" },
  { label: "Containerization", icon: "container" },
  { label: "Microservices", icon: "microservices" },
  { label: "AI & Automation", icon: "ai" },
  { label: "Security & Auth", icon: "security" },
  { label: "System Scalability", icon: "scale" },
];

export type OrbitIconName =
  | "python"
  | "docker"
  | "postgresql"
  | "linux"
  | "django"
  | "fastapi"
  | "redis"
  | "go"
  | "react"
  | "kubernetes";

export type OrbitItem =
  | { kind: "label"; text: string }
  | { kind: "icon"; icon: OrbitIconName; label: string };

/** Alternating generic capability pills and real tech icons around the outer hero orbit. */
export const ORBIT_ITEMS: OrbitItem[] = [
  { kind: "label", text: "Backend" },
  { kind: "icon", icon: "python", label: "Python" },
  { kind: "label", text: "DevOps" },
  { kind: "icon", icon: "docker", label: "Docker" },
  { kind: "label", text: "AI/ML" },
  { kind: "icon", icon: "postgresql", label: "PostgreSQL" },
  { kind: "label", text: "Cloud" },
  { kind: "icon", icon: "linux", label: "Linux" },
];

/** Counter-rotating inner ring mixing tech icons and compact text pills. */
export const INNER_ORBIT_ITEMS: OrbitItem[] = [
  { kind: "icon", icon: "django", label: "Django" },
  { kind: "label", text: "AWS" },
  { kind: "icon", icon: "fastapi", label: "FastAPI" },
  { kind: "icon", icon: "redis", label: "Redis" },
  { kind: "label", text: "Azure" },
  { kind: "icon", icon: "go", label: "Go" },
  { kind: "icon", icon: "react", label: "React" },
  { kind: "icon", icon: "kubernetes", label: "Kubernetes" },
];

export type LogLevel = "INFO" | "API" | "CACHE" | "DB" | "OK" | "CI" | "WARN";

export interface LogLine {
  level: LogLevel;
  message: string;
}

export const LOG_LINES: LogLine[] = [
  { level: "INFO", message: "🍵 Tea refilled · coding resumed" },
  { level: "CACHE", message: "Redis remembers everything · 3ms" },
  { level: "DB", message: "PostgreSQL says hi · done in 12ms" },
  { level: "API", message: "POST /v1/hello-world · 200 OK · welcome, dev!" },
  { level: "WARN", message: "low tea detected · auto-refill in 5 min" },
  { level: "OK", message: "✓ deployed to AWS · no bugs today (yet)" },
  { level: "CI", message: "pipeline #128 passed · morale +100" },
];

export type SkillIconName =
  | "django"
  | "fastapi"
  | "flask"
  | "springboot"
  | "python"
  | "go"
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwindcss"
  | "docker"
  | "kubernetes"
  | "argocd"
  | "terraform"
  | "linux"
  | "git"
  | "postgresql"
  | "mysql"
  | "mongodb"
  | "redis"
  | "cloud"
  | "pipeline"
  | "spark";

export type SkillCategoryIcon = "server" | "cloud" | "database" | "layout" | "spark";

export interface SkillItem {
  name: string;
  icon: SkillIconName;
  core?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  path: string;
  icon: SkillCategoryIcon;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend & APIs",
    path: "backend/",
    icon: "server",
    skills: [
      { name: "Python", icon: "python", core: true },
      { name: "Django", icon: "django", core: true },
      { name: "FastAPI", icon: "fastapi", core: true },
      { name: "Flask", icon: "flask" },
      { name: "Spring Boot", icon: "springboot" },
      { name: "Go", icon: "go" },
    ],
  },
  {
    id: "devops",
    title: "Cloud & DevOps",
    path: "devops/",
    icon: "cloud",
    skills: [
      { name: "Git", icon: "git", core: true },
      { name: "CI/CD", icon: "pipeline", core: true },
      { name: "Linux", icon: "linux", core: true },
      { name: "Docker", icon: "docker", core: true },
      { name: "Kubernetes", icon: "kubernetes", core: true },
      { name: "AWS", icon: "cloud", core: true },
      { name: "Terraform", icon: "terraform", core: true },
      { name: "Argo CD", icon: "argocd", core: true },
      { name: "Azure", icon: "cloud", core: true },
    ],
  },
  {
    id: "databases",
    title: "Data & Caching",
    path: "databases/",
    icon: "database",
    skills: [
      { name: "PostgreSQL", icon: "postgresql", core: true },
      { name: "Redis", icon: "redis", core: true },
      { name: "MySQL", icon: "mysql", core: true },
      { name: "MongoDB", icon: "mongodb", core: true },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    path: "frontend/",
    icon: "layout",
    skills: [
      { name: "React", icon: "react", core: true },
      { name: "Next.js", icon: "nextjs", core: true },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    id: "ai",
    title: "AI & LLM Systems",
    path: "ai/",
    icon: "spark",
    skills: [
      { name: "LLM APIs", icon: "spark", core: true },
      { name: "RAG", icon: "spark", core: true },
      { name: "Vector Search", icon: "spark", core: true },
      { name: "Tool Calling", icon: "spark", core: true },
    ],
  },
];

export type SoftSkillIcon = "spark" | "users" | "refresh" | "bolt";

export interface SoftSkill {
  name: string;
  stage: string;
  detail: string;
  icon: SoftSkillIcon;
}

export const SOFT_SKILLS: SoftSkill[] = [
  {
    name: "Problem Solving",
    stage: "debug",
    detail: "Tracing complex issues to their root cause across the stack.",
    icon: "spark",
  },
  {
    name: "Collaboration",
    stage: "collaborate",
    detail: "Contributing through thoughtful code reviews, knowledge sharing and clear ownership.",
    icon: "users",
  },
  {
    name: "Adaptability",
    stage: "adapt",
    detail: "Learning new technologies quickly and applying them pragmatically.",
    icon: "refresh",
  },
  {
    name: "Agile Delivery",
    stage: "deliver",
    detail: "Shipping in small iterations with clear priorities and regular feedback.",
    icon: "bolt",
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  latest?: boolean;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Gujarat Vidyapith University",
    location: "Ahmedabad, Gujarat",
    period: "2023 — 2025",
    description: "Specialized in Advanced Software Engineering, Distributed Systems, and AI-driven applications.",
    latest: true,
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Gujarat University",
    location: "Ahmedabad, Gujarat",
    period: "2020 — 2023",
    description: "Focused on core Computer Science fundamentals, Web Technologies, and Database Management.",
  },
];

export type InterestIcon = "cap" | "book" | "mic" | "globe";

export interface InterestItem {
  name: string;
  icon: InterestIcon;
}

export const INTERESTS: InterestItem[] = [
  { name: "Learning", icon: "cap" },
  { name: "Reading", icon: "book" },
  { name: "Singing", icon: "mic" },
  { name: "Travelling", icon: "globe" },
];

export const INTERESTS_TAGLINE = "Curiosity fuels both my code and my life.";

export const DEPLOY_FINALE = {
  stage: "ship",
  hint: "Tap to deploy",
  command: "deploy --together",
  logs: ["build passed", "4/4 stages green", "released to production"],
  headline: "Success, Together.",
  subtext: "Your project could be the next deploy.",
  cta: { label: "Let's Build Together", section: "contact" },
} as const;

export type ServiceIcon = "code" | "api" | "cloud" | "fullstack" | "database" | "ai";

export interface ServiceItem {
  title: string;
  description: string;
  icon: ServiceIcon;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    title: "Backend Engineering",
    description:
      "Designing modular monoliths and microservices with a focus on performance, clarity and long-term maintainability.",
    icon: "code",
    deliverables: [
      "Microservices and modular service architecture",
      "Authentication, RBAC and background processing",
      "Performance profiling and optimization",
    ],
  },
  {
    title: "API Design & Integration",
    description:
      "Building secure, well-documented APIs that frontend teams and partners can integrate with confidence.",
    icon: "api",
    deliverables: [
      "REST and GraphQL API design",
      "OAuth 2.0 and JWT security",
      "OpenAPI documentation and webhooks",
    ],
  },
  {
    title: "DevOps & Cloud",
    description:
      "Automating build, deployment and infrastructure workflows for consistent, dependable releases.",
    icon: "cloud",
    deliverables: [
      "Containerization with Docker and Kubernetes",
      "CI/CD and GitOps with Argo CD",
      "AWS provisioning, monitoring and alerting",
    ],
  },
  {
    title: "Full-Stack Products",
    description:
      "Delivering complete web applications that connect robust APIs with intuitive, responsive interfaces.",
    icon: "fullstack",
    deliverables: [
      "End-to-end feature delivery",
      "Responsive, accessible interfaces",
      "Predictable state management and API integration",
    ],
  },
  {
    title: "Database Engineering",
    description:
      "Designing data layers that stay consistent and performant as applications grow.",
    icon: "database",
    deliverables: [
      "Schema design and indexing strategy",
      "Query optimization and caching",
      "Safe, low-downtime migrations",
    ],
  },
  {
    title: "AI & LLM Integration",
    description:
      "Bringing practical AI capabilities into production software, with attention to accuracy, safety and cost.",
    icon: "ai",
    deliverables: [
      "RAG and semantic search pipelines",
      "LLM tool-calling workflows",
      "Evaluation, guardrails and cost control",
    ],
  },
];
