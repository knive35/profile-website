export interface PersonalProject {
  repo: string;
  title: string;
  year: string;
  liveUrl?: string;
  description: string;
  tech: string[];
}

export interface ClientProject {
  title: string;
  summary: string;
  contribution: string;
  challenge: string;
  impact: string;
  tech: string[];
}

export const profile = {
  name: "Kamesh Burde",
  title: "Senior full stack engineer",
  intro:
    "I lead a team of 10 engineers at Infosys, building web platforms from micro-frontends down to the services and AWS infrastructure behind them. After hours I make browser games.",
  location: "Bangalore, India",
  availability: "Open to opportunities",
  email: "kameshburde35@gmail.com",
  resumeUrl: "/resume.pdf",
  githubUsername: "knive35",
  githubUrl: "https://github.com/knive35",
  linkedinUrl: "https://www.linkedin.com/in/kamesh35/",
  leetcodeUsername: "burde",
  leetcodeUrl: "https://leetcode.com/u/burde/",
};

export const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#work", label: "Client work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

/** The large project at the top of the projects section. */
export const featuredProject: PersonalProject = {
  repo: "squarehold",
  title: "Game Gallery",
  liveUrl: "https://squarehold.onrender.com",
  year: "2026",
  description:
    "A hub of online multiplayer games that run in the browser. Create a room, share the link and play, with no accounts. Each game is a self-contained folder with its own rules, server logic and tests, and the gallery picks up new ones automatically.",
  tech: ["Node.js", "Express", "Socket.IO", "JavaScript"],
};

/** Smaller projects. Any other public, non-fork repository is listed below these automatically. */
export const personalProjects: PersonalProject[] = [
  {
    repo: "profile-website",
    title: "This website",
    year: "2026",
    description: "My portfolio, with project and LeetCode data that refreshes every hour.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    repo: "nextwork-web-project",
    title: "Java build pipeline on AWS",
    year: "2025",
    description:
      "A small Java web app used to practise AWS delivery: a build spec that pulls dependencies from CodeArtifact and packages a WAR with Maven.",
    tech: ["Java", "Maven", "AWS CodeArtifact"],
  },
  {
    repo: "ekart-ui",
    title: "Ekart",
    year: "2020",
    description: "A shopping site front end with a product carousel, login, profile and cart pages.",
    tech: ["Angular", "TypeScript", "Angular Material"],
  },
];

export const clientProjects: ClientProject[] = [
  {
    title: "Woodside Energy geophysics platform",
    summary: "An automation platform that streamlines geospatial data workflows for geophysicists.",
    contribution:
      "Built custom Material UI components, connected Esri Maps with DataGrid and added Highcharts visualizations.",
    challenge: "Rendering and interacting with large geospatial datasets without slowing down.",
    impact: "A faster, more responsive workflow for geophysicists working with large-scale datasets.",
    tech: ["React", "TypeScript", "Material UI", "Esri Maps", "Highcharts"],
  },
  {
    title: "Infosys Equinox Ultra Storefront",
    summary: "A white-labelled e-commerce storefront built from micro-frontends.",
    contribution:
      "Integrated Strapi CMS and built reusable components, semantic URLs, dynamic SEO and plugin integrations.",
    challenge: "Letting each brand deploy independently without breaking the shared interface or its SEO.",
    impact: "Multiple brand storefronts ship from one codebase on independent release cycles.",
    tech: ["Next.js", "React", "Module Federation", "Strapi CMS"],
  },
  {
    title: "Infosys Equinox",
    summary: "The core commerce platform: analytics dashboards, reporting and a drag-and-drop website builder.",
    contribution: "Built the dashboards, reporting modules and website builder features.",
    challenge: "Keeping a large enterprise dashboard fast and maintainable as it grew.",
    impact: "Better frontend performance through lazy loading and a component library reused across the platform.",
    tech: ["React", "Angular", "Material UI", "Highcharts", "Spring Boot"],
  },
];

export const architecture = [
  { name: "Micro-frontends", detail: "React and Next.js modules, deployed independently and composed at runtime with Module Federation." },
  { name: "API gateway", detail: "One entry point that routes each request to the right service." },
  { name: "Spring Boot services", detail: "Java microservices, each owning its own domain." },
  { name: "Data layer", detail: "MongoDB, MySQL and PostgreSQL, chosen to suit each service." },
  { name: "AWS", detail: "EC2, S3 and Lambda for hosting, storage and event-driven work." },
];

export const experience = {
  role: "Specialist Programmer",
  company: "Infosys",
  period: "July 2018 to present",
  points: [
    "Lead a team of 10 engineers delivering enterprise applications across frontend, backend and cloud.",
    "Build cloud-native solutions on AWS EC2, S3 and Lambda.",
    "Review code and mentor engineers.",
    "Received multiple Employee of the Year awards, Outstanding performance ratings and client appreciation emails.",
  ],
};

export const education = {
  degree: "B.Tech, Mathematics and Computing",
  school: "IIT Guwahati",
  period: "2014 to 2018",
};

export const skillGroups = [
  { name: "Frontend", skills: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Redux", "Material UI"] },
  { name: "Backend", skills: ["Java", "Spring Boot", "Node.js", "Express", "REST APIs"] },
  { name: "Architecture", skills: ["Micro-frontends", "Microservices", "Module Federation"] },
  { name: "Cloud and delivery", skills: ["AWS EC2, S3 and Lambda", "Docker", "Jenkins", "GitHub Actions"] },
  { name: "Data", skills: ["MongoDB", "MySQL", "PostgreSQL", "Esri Maps", "Highcharts", "DataGrid"] },
  { name: "Tools", skills: ["Git", "Strapi CMS", "Data structures and algorithms"] },
];
