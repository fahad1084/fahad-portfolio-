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
      "A mobile app for building reaction videos: upload an image or video, pick an AI avatar, feed it a script or voice clip, and position it as a movable overlay across a multi-scene project that exports as a finished video. Foundation and Firebase integration are complete; AI avatar generation via the HeyGen API is in active development.",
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
      "Final year project: a web platform that takes a model from raw dataset to live predictions on AWS without touching the console. Users upload data, train on SageMaker through a Step Functions pipeline across eight model types (from XGBoost and K-means to ResNet and Hugging Face transformers), watch live training metrics, version models in a registry, and deploy them as keyed REST APIs. Also includes Bedrock chat, cost quotes with AWS Budgets alerts, and an MFA-protected admin console. All 12 modules are built and verified on live AWS, backed by 1,000+ automated tests.",
    categories: ["AI/ML", "Web"],
    stack: ["React", "Tailwind CSS", "Express", "SageMaker", "Step Functions", "Lambda", "Cognito", "DynamoDB", "API Gateway", "Bedrock", "AWS CDK"],
    links: [{ label: "GitHub", url: "https://github.com/Hussnain83/vertex-flow/tree/fyp-2-final-push" }],
    featured: true,
  },
  {
    id: "apex-strategy-ai",
    name: "ApexStrategy AI",
    tagline: "F1 race strategy, lap by lap",
    description:
      "An F1 race strategy simulator built on real timing data: 148 races and 163,000 laps from 2020 to 2026. A GRU neural network predicts the next lap time from a driver's recent laps (0.42 s mean error on unseen 2026 races, ahead of gradient boosting and simple baselines), and a strategy engine uses it to compare pit plans, search for the fastest one, and test safety-car what-ifs. Also includes lap-by-lap race replay on real circuit maps, multi-driver comparison, season reviews and strategy trends. The live demo runs on a one-race sample of the data.",
    categories: ["AI/ML", "Web", "Data"],
    stack: ["Python", "TensorFlow", "ONNX Runtime", "FastAPI", "scikit-learn", "React", "TypeScript", "Recharts", "SQLite", "FastF1"],
    links: [
      { label: "Live Demo", url: "https://apex-strategy-ai.vercel.app" },
      { label: "GitHub", url: "https://github.com/fahad1084/ApexStrategyAI" },
    ],
    featured: true,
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
      "An interactive dashboard turning Pakistan's road accident data into actionable insight, with 11 pages covering accident heatmaps, province comparisons, international benchmarking, and a personal risk calculator. Two ML models predict accident severity and fatality counts, reaching 100% and 0.996 R² respectively on the evaluation set.",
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
      "An AI outfit-rating app: snap a photo and Gemini Vision scores your fit for the occasion, with a shareable verdict card and full history tracking. Built with Google OAuth via Supabase and real-time AI scoring.",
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
      "A fully responsive car rental platform for major Pakistani cities, with advanced search and filtering by brand, model, and price, secure authentication, customer reviews, and detailed service pages, all built from scratch in vanilla HTML, CSS, and JavaScript.",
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
      "A full relational database system for managing multi-sport tournaments, built for an Advanced Database Management Systems course. Ten tables normalized through 1NF–3NF, three PL/pgSQL triggers (auto-ranking, double-booking prevention, audit logging), ACID-compliant transactions with rollback, three RBAC security roles, six OLAP queries using ROLLUP/CUBE/window functions, and query optimization work that cut average execution time by 39% through targeted indexing, backed by a 14-page Streamlit dashboard for live standings, results entry, and analytics.",
    categories: ["Data"],
    stack: ["PostgreSQL", "Python", "Streamlit", "pandas", "Plotly", "psycopg2"],
    links: [{ label: "GitHub", url: "https://github.com/fahad1084/sports-tournament-management-system-" }],
  },
  {
    id: "techify",
    name: "Techify",
    tagline: "Mobile & home accessories, delivered",
    description:
      "A cross-platform e-commerce app for browsing and purchasing mobile and home accessories, with real-time order tracking, light/dark themes, and multi-gateway payments, built as an academic Flutter project with Firebase.",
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
];

export const resumeUrl = "/resume.pdf";
