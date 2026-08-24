export type ProjectCategory = "Flutter" | "Web" | "AI/ML" | "Data";

export type ProjectStatus = "shipped" | "in-development";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  categories: ProjectCategory[];
  stack: string[];
  links: { label: string; url: string }[];
  featured?: boolean;
  status?: ProjectStatus;
}

export const projects: Project[] = [
  {
    id: "screen-reactions",
    name: "Screen Reactions",
    tagline: "AI avatars react to your content",
    description:
      "A mobile app for building reaction videos — upload an image or video, pick an AI avatar, feed it a script or voice clip, and position it as a movable overlay across a multi-scene project that exports as a finished video. Foundation and Firebase integration are complete; AI avatar generation via the HeyGen API is in active development.",
    categories: ["Flutter", "AI/ML"],
    stack: ["Flutter", "Riverpod", "Firebase", "HeyGen API", "go_router"],
    links: [],
    status: "in-development",
  },
  {
    id: "vertex-flow",
    name: "Vertex Flow",
    tagline: "Your ML journey, automated",
    description:
      "Final year project — a web platform that abstracts away AWS's ML infrastructure so students and small teams can upload a dataset, train a model, and deploy it as a live REST API without touching the AWS console. Orchestrates SageMaker training jobs, real-time metrics monitoring, model versioning, and one-click deployment through a Step Functions pipeline, with Amazon Bedrock integration for foundation model access.",
    categories: ["AI/ML", "Web"],
    stack: ["React", "Tailwind CSS", "AWS Lambda", "SageMaker", "Step Functions", "Cognito", "DynamoDB", "Bedrock"],
    links: [{ label: "GitHub", url: "https://github.com/Hussnain83/vertex-flow" }],
    featured: true,
    status: "in-development",
  },
  {
    id: "splitly",
    name: "Splitly",
    tagline: "Group expenses, sorted",
    description:
      "A full-stack expense splitting and group payment management app, in active development, built on a modern scalable architecture for tracking shared costs and settling balances between groups.",
    categories: ["Flutter"],
    stack: ["Flutter", "Firebase"],
    links: [{ label: "GitHub", url: "https://github.com/fahad1084/splitly" }],
    status: "in-development",
  },
  {
    id: "roadguard",
    name: "RoadGuard Pakistan",
    tagline: "Data-driven road safety intelligence",
    description:
      "An interactive dashboard turning Pakistan's road accident data into actionable insight — 11 pages covering accident heatmaps, province comparisons, international benchmarking, and a personal risk calculator. Two ML models predict accident severity and fatality counts, reaching 100% and 0.996 R² respectively on the evaluation set.",
    categories: ["Data", "AI/ML"],
    stack: ["Python", "Streamlit", "scikit-learn", "XGBoost", "Pandas", "Folium"],
    links: [
      { label: "Live Dashboard", url: "https://road-accidents-pakistan-mzv8xqsctzm4f9tpa9ntq4.streamlit.app" },
      { label: "GitHub", url: "https://github.com/fahad1084/road-accidents-pakistan" },
    ],
    featured: true,
  },
  {
    id: "rated",
    name: "Rated",
    tagline: "Your life, rated",
    description:
      "An AI outfit-rating app — snap a photo and Gemini Vision scores your fit for the occasion, with a shareable verdict card and full history tracking. Built with Google OAuth via Supabase and real-time AI scoring.",
    categories: ["Flutter", "AI/ML"],
    stack: ["Flutter", "Gemini Vision API", "Supabase", "Riverpod"],
    links: [
      { label: "GitHub", url: "https://github.com/fahad1084/rated" },
      { label: "Download APK", url: "https://github.com/fahad1084/rated/releases/tag/v1.0.0" },
    ],
  },
  {
    id: "urban-wheels",
    name: "Urban Wheels",
    tagline: "Car rentals across Pakistan",
    description:
      "A fully responsive car rental platform for major Pakistani cities — advanced search and filtering by brand, model, and price, secure authentication, customer reviews, and detailed service pages, all built from scratch in vanilla HTML, CSS, and JavaScript.",
    categories: ["Web"],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Live Demo", url: "https://fahad1084.github.io/urban-wheels/" },
      { label: "GitHub", url: "https://github.com/fahad1084/urban-wheels" },
    ],
  },
  {
    id: "sports-tournament-db",
    name: "Sports Tournament Management System",
    tagline: "Production-grade database engineering",
    description:
      "A full relational database system for managing multi-sport tournaments, built for an Advanced Database Management Systems course. Ten tables normalized through 1NF–3NF, three PL/pgSQL triggers (auto-ranking, double-booking prevention, audit logging), ACID-compliant transactions with rollback, three RBAC security roles, six OLAP queries using ROLLUP/CUBE/window functions, and query optimization work that cut average execution time by 39% through targeted indexing — backed by a 14-page Streamlit dashboard for live standings, results entry, and analytics.",
    categories: ["Data"],
    stack: ["PostgreSQL", "Python", "Streamlit", "pandas", "Plotly", "psycopg2"],
    links: [{ label: "GitHub", url: "https://github.com/fahad1084/sports-tournament-management-system-" }],
  },
  {
    id: "techify",
    name: "Techify",
    tagline: "Mobile & home accessories, delivered",
    description:
      "A cross-platform e-commerce app for browsing and purchasing mobile and home accessories, with real-time order tracking, light/dark themes, and multi-gateway payments — built as an academic Flutter project with Firebase.",
    categories: ["Flutter"],
    stack: ["Flutter", "Firebase"],
    links: [
      { label: "GitHub", url: "https://github.com/fahad1084/techify" },
      { label: "Download APK", url: "https://github.com/fahad1084/techify/releases/tag/v1.0.0" },
    ],
  },
];

export interface Skill {
  name: string;
  icon: string;
  featured?: boolean;
}

export const skills: Skill[] = [
  { name: "Flutter", icon: "SiFlutter", featured: true },
  { name: "React", icon: "SiReact", featured: true },
  { name: "Python", icon: "SiPython", featured: true },
  { name: "Dart", icon: "SiDart" },
  { name: "JavaScript", icon: "SiJavascript" },
  { name: "HTML & CSS", icon: "SiHtml5" },
  { name: "C#", icon: "SiSharp" },
  { name: ".NET", icon: "SiDotnet" },
  { name: "Firebase", icon: "SiFirebase" },
  { name: "Supabase", icon: "SiSupabase" },
  { name: "AWS", icon: "SiAmazonwebservices" },
  { name: "MySQL", icon: "SiMysql" },
  { name: "Bootstrap", icon: "SiBootstrap" },
];

export const socials = [
  { label: "GitHub", url: "https://github.com/fahad1084", icon: "SiGithub" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-fahad-noor-831651367", icon: "FaLinkedin" },
  { label: "Discord", url: "https://discordapp.com/users/1316392403476680728", icon: "SiDiscord" },
  { label: "Reddit", url: "https://www.reddit.com/u/Mysterious_Dot_1084/s/VfWUL1R9On", icon: "SiReddit" },
];

export const resumeUrl = "/resume.pdf";
