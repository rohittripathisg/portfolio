// =========================================================================
// SITE CONTENT — edit this file to personalize the entire portfolio.
// Fields marked TODO should be replaced with your real information/links.
// =========================================================================

export const siteConfig = {
  name: "Rohit",
  title: "Lead Technology Consultant",
  tagline: "Building scalable enterprise systems with Java & Cloud",
  description:
    "Portfolio of a Lead Technology Consultant specializing in Java Distributed Systems, Spring Boot, Microservices, and Cloud-native architecture.",
  url: "https://rohittripathiportfolio.com", // TODO: replace with your real domain
  email: "rohit.tripathisg@gmail.com", // TODO
  location: "Singapore",
  resumeUrl: "/Rohit.pdf", // TODO: replace file in /public/resume.pdf
  social: {
    github: "https://github.com/rohittripathisg", // TODO
    linkedin: "www.linkedin.com/in/rohit-tripathisg", // TODO
    medium: "https://medium.com/@rohit.tripathisg", // TODO
    twitter: "", // optional
  },
};

export const about = {
  heading: "About Me",
  paragraphs: [
    "I'm a Lead Technology Consultant based in Singapore, currently at DXC Technology, with a career spanning organizations like Bank of Singapore, NCS Pte Ltd, HCLTech, and Accenture.",
    "My work centers on designing and delivering enterprise-grade Java systems — from Spring Boot microservices and event-driven architectures with Apache Kafka, to cloud deployments on AWS and Azure using Docker and Kubernetes.",
    "I care about clean architecture, resilient systems, and translating whiteboard designs into production-ready platforms — recently working on insurance-domain REST APIs and policy management features end-to-end.",
  ],
  highlights: [
    { label: "Years of Experience", value: "10+" },
    { label: "Enterprise Projects Delivered", value: "20+" },
    { label: "Core Stack", value: "Java / Spring Boot" },
    { label: "Based In", value: "Singapore" },
  ],
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "DXC Technology",
    role: "Lead Technology Consultant",
    period: "Jun 2026 — Present",
    location: "Singapore",
    points: [
      "Leading design and development of enterprise Java/Spring Boot services for insurance platform clients.",
      "Architecting microservices with REST APIs, Apache Kafka event streaming, and cloud-native deployment pipelines.",
      "Translating architecture whiteboard sessions into structured technical documentation and diagrams.",
    ],
  },
  {
    company: "HCLTech",
    role: "Technology Consultant", // TODO: confirm exact title
    period: "TODO — Jun 2026",
    location: "Singapore",
    points: [
      "Delivered Java-based enterprise solutions using Spring Boot and Microservices architecture.",
      "Worked with AWS/Azure cloud infrastructure, Docker, and Kubernetes for scalable deployments.",
      "Collaborated with cross-functional teams on CI/CD pipeline design and implementation.",
    ],
  },
  {
    company: "Bank of Singapore",
    role: "TODO — Title",
    period: "TODO",
    location: "Singapore",
    points: [
      "TODO: add key responsibilities and achievements.",
    ],
  },
  {
    company: "NCS Pte Ltd",
    role: "TODO — Title",
    period: "TODO",
    location: "Singapore",
    points: [
      "TODO: add key responsibilities and achievements.",
    ],
  },
  {
    company: "Accenture",
    role: "TODO — Title",
    period: "TODO",
    location: "TODO",
    points: [
      "TODO: add key responsibilities and achievements.",
    ],
  },
];

export type SkillCategory = {
  category: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    category: "Languages & Frameworks",
    items: ["Java", "Spring Boot", "Spring Cloud", "REST APIs", "Microservices"],
  },
  {
    category: "Messaging & Data",
    items: ["Apache Kafka", "SQL", "PostgreSQL", "Redis"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD Pipelines", "Jenkins"],
  },
  {
    category: "Practices",
    items: ["System Design", "Microservices Architecture", "Agile/Scrum", "Technical Documentation"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Insurance Policy Switch Platform", // TODO: rename if needed / confidential
    description:
      "Multi-page UI and case creation API enabling policy switch workflows on an enterprise insurance platform, built with Spring Boot microservices.",
    tags: ["Java", "Spring Boot", "REST API", "Microservices"],
    repoUrl: "", // often private — leave blank if confidential
  },
  {
    title: "TODO: Project Name",
    description: "TODO: One or two sentence description of the project and the problem it solves.",
    tags: ["Java", "Kafka", "AWS"],
    liveUrl: "",
    repoUrl: "",
  },
  {
    title: "TODO: Project Name",
    description: "TODO: One or two sentence description of the project and the problem it solves.",
    tags: ["Spring Boot", "Kubernetes", "Docker"],
    liveUrl: "",
    repoUrl: "",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
};

export const certifications: Certification[] = [
  {
    name: "TODO: e.g. AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "TODO",
    credentialUrl: "",
  },
  {
    name: "TODO: e.g. Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    date: "TODO",
    credentialUrl: "",
  },
  {
    name: "TODO: e.g. Certified Kubernetes Application Developer",
    issuer: "CNCF",
    date: "TODO",
    credentialUrl: "",
  },
];

// GitHub username used for live stats widgets
export const githubUsername = "your-username"; // TODO

// Medium articles — either hardcode below or fetch live at runtime via RSS
export type Article = {
  title: string;
  excerpt: string;
  url: string;
  date: string;
};

export const fallbackArticles: Article[] = [
  {
    title: "TODO: Your Medium article title",
    excerpt: "TODO: Short excerpt or summary of the article.",
    url: "https://medium.com/@your-username/article-slug",
    date: "TODO",
  },
];
