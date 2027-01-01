export interface SocialLink {
  name: string;
  url: string;
  iconName: "github" | "linkedin" | "mail";
}

/** A skill shown on the radar. `skill` is its name in `skillGroups`; `angle` is in degrees, clockwise from the right. */
export interface RadarBlip {
  label: string;
  skill: string;
  angle: number;
}

/** A stop on the career flight path. `at` is how far along the path it sits, from 0 to 1. */
export interface CareerStop {
  when: string;
  title: string;
  text: string;
  at: number;
}

export interface Award {
  title: string;
  from: string;
  back: string;
  icon: "star" | "cap" | "mail";
}

export interface StatusRow {
  k: string;
  v: string;
}

export interface Counter {
  label: string;
  target: number;
  suffix?: string;
}

export interface Skill {
  name: string;
  level: string;
  used: string;
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  tech: string[];
}

export interface ProjectDetail {
  k: string;
  v: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  /** Name on the departure board, at most 16 characters. */
  boardName: string;
  gate: string;
  description: string;
  techLine: string;
  detail: ProjectDetail[];
}

export interface GitHubProject {
  title: string;
  description: string;
  techLine: string;
  preview: "games" | "site" | "pipeline" | "days";
  repoUrl: string;
  repoLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface YouTubeChannel {
  name: string;
  description: string;
  url: string;
  linkLabel: string;
  /** Where the video list comes from: a playlist (in its own order) or a channel (newest first). */
  feed: { playlistId: string } | { channelId: string };
}

export interface ArchNode {
  name: string;
  tooltip: string;
}

export interface ProfileData {
  name: string;
  title: string;
  tagline: string;
  experienceYears: string;
  company: string;
  companyRole: string;
  location: string;
  availability: string;
  education: string;
  navLinks: { href: string; label: string }[];
  statusRows: StatusRow[];
  counters: Counter[];
  about: { paragraphs: string[] };
  skillGroups: SkillGroup[];
  radar: RadarBlip[];
  career: CareerStop[];
  awards: Award[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  github: { username: string; url: string; projects: GitHubProject[] };
  youtube: YouTubeChannel[];
  architecture: ArchNode[];
  socials: SocialLink[];
  email: string;
  resumeUrl: string;
  leetcodeUsername: string;
  leetcodeUrl: string;
}

export const profileData: ProfileData = {
  name: "Kamesh Burde",
  title: "Senior Software Engineer · Full Stack & Cloud",
  tagline:
    "I turn ideas into scalable, production-ready software. Engineering elegant systems across frontend, backend, and cloud.",
  experienceYears: "7+",
  company: "Infosys",
  companyRole: "Specialist Programmer",
  location: "Bangalore, India",
  availability: "Open to opportunities",
  education: "B.Tech, Mathematics and Computing, IIT Guwahati (2014–2018)",

  navLinks: [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#career", label: "Career" },
    { href: "#awards", label: "Awards" },
    { href: "#projects", label: "Projects" },
    { href: "#github", label: "GitHub" },
    { href: "#youtube", label: "YouTube" },
    { href: "#architecture", label: "How I build" },
    { href: "#activity", label: "Activity" },
    { href: "#contact", label: "Contact" },
  ],

  statusRows: [
    { k: "Experience", v: "7+ Years" },
    { k: "Focus", v: "Full Stack Engineering" },
    { k: "Cloud", v: "AWS" },
    { k: "Frontend", v: "React / Next.js / Angular" },
    { k: "Backend", v: "Java / Node.js" },
    { k: "Architecture", v: "Microservices / Micro-Frontends" },
    { k: "Location", v: "Bangalore, India" },
    { k: "Status", v: "Open to opportunities" },
  ],

  counters: [
    { label: "Years experience", target: 7, suffix: "+" },
    { label: "Core technologies", target: 20, suffix: "+" },
    { label: "Architecture patterns", target: 3 },
    { label: "Engineers led", target: 10 },
  ],

  about: {
    paragraphs: [
      "Senior Full Stack Engineer with 7+ years of experience delivering enterprise-scale applications using React, Next.js, Angular, Java, Spring Boot, Node.js and AWS, with particular depth in micro-frontend architecture, system design and performance optimization.",
      "At Infosys I lead a team of 10 engineers across the Equinox platform suite, from module-federated frontends to the microservices and cloud infrastructure behind them. I conduct code reviews, mentor, and turn architectural decisions into software that ships reliably.",
    ],
  },

  skillGroups: [
    {
      name: "Frontend",
      skills: [
        { name: "React.js", level: "Advanced", used: "Woodside Energy automation platform, Infosys Equinox suite" },
        { name: "Next.js", level: "Advanced", used: "Infosys Equinox Ultra Storefront" },
        { name: "Angular", level: "Proficient", used: "Infosys Equinox analytics dashboards" },
        { name: "JavaScript / TypeScript", level: "Advanced", used: "Core language across all frontend work" },
        { name: "Redux", level: "Proficient", used: "State management across dashboard applications" },
        { name: "Material UI", level: "Advanced", used: "Custom components for Woodside Energy, enterprise dashboards" },
      ],
    },
    {
      name: "Backend",
      skills: [
        { name: "Java", level: "Advanced", used: "Enterprise platform services at Infosys" },
        { name: "Spring Boot", level: "Advanced", used: "Enterprise microservices" },
        { name: "Node.js / Express", level: "Advanced", used: "Internal APIs and platform services" },
        { name: "REST APIs", level: "Advanced", used: "All backend integration work" },
      ],
    },
    {
      name: "Cloud & DevOps",
      skills: [
        { name: "AWS EC2 / S3 / Lambda", level: "Proficient", used: "Application hosting, storage & event-driven tasks" },
        { name: "Docker", level: "Proficient", used: "Containerized service deployment" },
        { name: "Jenkins / GitHub Actions", level: "Proficient", used: "CI/CD pipelines" },
      ],
    },
    {
      name: "Database",
      skills: [
        { name: "MongoDB", level: "Proficient", used: "Website builder & content-driven platforms" },
        { name: "MySQL", level: "Proficient", used: "Enterprise relational data" },
        { name: "PostgreSQL", level: "Proficient", used: "Enterprise relational data" },
      ],
    },
    {
      name: "Architecture",
      skills: [
        { name: "Microservices", level: "Advanced", used: "Enterprise platform suite" },
        { name: "Micro Frontends", level: "Advanced", used: "Infosys Equinox Ultra Storefront" },
        { name: "Module Federation", level: "Advanced", used: "Shared-shell frontend architecture" },
      ],
    },
    {
      name: "Data & Visualization",
      skills: [
        { name: "Esri Maps", level: "Proficient", used: "Woodside Energy geospatial platform" },
        { name: "DataGrid", level: "Proficient", used: "Large-dataset rendering, Woodside Energy" },
        { name: "Highcharts", level: "Proficient", used: "Analytics dashboards, Infosys Equinox" },
      ],
    },
    {
      name: "Tools",
      skills: [
        { name: "Git / GitHub", level: "Advanced", used: "Daily version control & collaboration" },
        { name: "Strapi CMS", level: "Proficient", used: "Infosys Equinox Ultra Storefront content layer" },
        { name: "Data Structures & Algorithms", level: "Proficient", used: "Problem-solving & interviews" },
      ],
    },
  ],

  radar: [
    { label: "React.js", skill: "React.js", angle: -80 },
    { label: "Java", skill: "Java", angle: -8 },
    { label: "Spring Boot", skill: "Spring Boot", angle: 62 },
    { label: "Next.js", skill: "Next.js", angle: 116 },
    { label: "Node.js", skill: "Node.js / Express", angle: 207 },
    { label: "Angular", skill: "Angular", angle: -112 },
    { label: "AWS", skill: "AWS EC2 / S3 / Lambda", angle: -45 },
    { label: "Docker", skill: "Docker", angle: 22 },
    { label: "MongoDB", skill: "MongoDB", angle: 92 },
    { label: "PostgreSQL", skill: "PostgreSQL", angle: 150 },
  ],

  career: [
    { when: "2014", title: "IIT Guwahati", text: "B.Tech in Mathematics and Computing, 2014 to 2018.", at: 0 },
    { when: "Jul 2018", title: "Joined Infosys", text: "Started at level L1, building enterprise platforms.", at: 0.34 },
    { when: "May 2021", title: "Promoted to L2", text: "Moved up from L1 to L2 at Infosys.", at: 0.67 },
    {
      when: "May 2024",
      title: "Promoted to L3",
      text: "Specialist Programmer L3, now leading a team of 10 engineers on the Equinox platform suite.",
      at: 1,
    },
  ],

  awards: [
    { title: "Employee of the Year", from: "Infosys Equinox", back: "Received more than once.", icon: "star" },
    { title: "Outstanding ratings", from: "Infosys", back: "Multiple Outstanding performance ratings.", icon: "star" },
    { title: "IIT Guwahati", from: "B.Tech, 2014 to 2018", back: "Mathematics and Computing.", icon: "cap" },
    { title: "Client appreciation", from: "Infosys", back: "Several appreciation emails from clients.", icon: "mail" },
  ],

  experience: [
    {
      role: "Specialist Programmer",
      company: "Infosys",
      period: "Jul 2018 to present",
      description:
        "Leading a team of 10 engineers delivering enterprise-scale applications across frontend, backend and cloud, spanning system architecture, micro-frontend composition and performance optimization on the Equinox platform suite.",
      achievements: [
        "Led a team of 10 engineers delivering enterprise applications",
        "Built cloud-native solutions on AWS EC2, S3 and Lambda",
        "Conducted code reviews and mentored engineers",
        "Received multiple Outstanding Performance Ratings, client appreciation emails and Employee of the Year awards",
      ],
      tech: ["React", "Next.js", "Angular", "Node.js", "Java", "Spring Boot", "AWS", "Microservices"],
    },
  ],

  projects: [
    {
      id: "equinox-ultra-storefront",
      boardName: "ULTRA STOREFRONT",
      gate: "E-commerce",
      title: "Infosys Equinox Ultra Storefront",
      description:
        "A white-labelled micro-frontend e-commerce storefront platform enabling multiple brands to ship independently.",
      techLine: "Next.js · React · Module Federation · Strapi CMS · REST APIs",
      detail: [
        { k: "Overview", v: "A white-labelled micro-frontend e-commerce storefront platform enabling multiple brands to ship independently." },
        { k: "Architecture", v: "Next.js/React micro-frontend shell with Module Federation, backed by a Strapi CMS content pipeline and enterprise REST APIs." },
        { k: "My contribution", v: "Integrated Strapi CMS, implemented reusable components, semantic URLs, dynamic SEO and plugin integrations." },
        { k: "Challenge", v: "Giving each brand storefront independent deployability without breaking the shared UI contract or SEO." },
        { k: "Impact", v: "Enabled multiple brand storefronts to ship from one codebase with dynamic SEO and independent release cycles." },
      ],
    },
    {
      id: "woodside-energy",
      boardName: "WOODSIDE ENERGY",
      gate: "Geospatial",
      title: "Woodside Energy Geophysics Automation Platform",
      description:
        "An automation platform for geophysicists, built to streamline geospatial data workflows with heavy interactive visualization.",
      techLine: "React · TypeScript · Material UI · Esri Maps · DataGrid · Highcharts",
      detail: [
        { k: "Overview", v: "An automation platform for geophysicists at Woodside Energy, built to streamline geospatial data workflows." },
        { k: "Architecture", v: "React/TypeScript frontend with custom Material UI components, Esri Maps for geospatial rendering and Highcharts for data visualization." },
        { k: "My contribution", v: "Built custom Material UI components, enhanced Esri Maps with DataGrid integration, implemented Highcharts visualizations and optimized rendering of large datasets." },
        { k: "Challenge", v: "Rendering and interacting with large geospatial datasets without degrading performance." },
        { k: "Impact", v: "Gave geophysicists a faster, more responsive automation workflow for large-scale datasets." },
      ],
    },
    {
      id: "infosys-equinox",
      boardName: "INFOSYS EQUINOX",
      gate: "Analytics",
      title: "Infosys Equinox",
      description:
        "The core Infosys Equinox platform: analytics dashboards, reporting modules and a drag-and-drop website builder.",
      techLine: "React · Angular · Material UI · Highcharts · Spring Boot",
      detail: [
        { k: "Overview", v: "The core Infosys Equinox platform: analytics dashboards, reporting modules and a drag-and-drop website builder." },
        { k: "Architecture", v: "React and Angular frontends with Highcharts visualizations, Material UI components and Spring Boot services." },
        { k: "My contribution", v: "Built analytics dashboards, reporting modules and drag-and-drop website builder functionality; improved performance through lazy loading and reusable components." },
        { k: "Challenge", v: "Keeping a large, feature-rich enterprise dashboard fast and maintainable as functionality grew." },
        { k: "Impact", v: "Improved frontend performance through lazy loading and a reusable component library adopted across the platform." },
      ],
    },
  ],

  github: {
    username: "knive35",
    url: "https://github.com/knive35",
    projects: [
      {
        title: "Game Gallery",
        description:
          "24 online multiplayer games and 6 solo puzzles that run in the browser. Create a room, share the link and play, with bots to fill empty seats.",
        techLine: "Node.js · Express · Socket.IO",
        preview: "games",
        repoUrl: "https://github.com/knive35/squarehold",
        liveUrl: "https://squarehold.onrender.com",
        liveLabel: "Play the games",
      },
      {
        title: "This portfolio",
        description: "The site you’re on. It loads my LeetCode and GitHub activity live.",
        techLine: "Next.js · React · TypeScript",
        preview: "site",
        repoUrl: "https://github.com/knive35/profile-website",
      },
      {
        title: "Java build pipeline on AWS",
        description:
          "A small Java web app that AWS CodeBuild compiles and packages with Maven, using dependencies from CodeArtifact.",
        techLine: "Java · Maven · AWS CodeBuild · CodeArtifact",
        preview: "pipeline",
        repoUrl: "https://github.com/knive35/nextwork-web-project",
      },
      {
        title: "30 Days of Python",
        description:
          "My fork of a popular open source course that teaches Python step by step. The lessons are by its original author.",
        techLine: "Python",
        preview: "days",
        repoUrl: "https://github.com/knive35/30-Days-Of-Python",
        repoLabel: "View fork",
      },
    ],
  },

  youtube: [
    {
      name: "8 Bits Deep",
      description: "Short, visual lessons on React and frontend system design. Start with React Explained, a series of 30.",
      url: "https://www.youtube.com/playlist?list=PLcfEt8nvWSpU",
      linkLabel: "Watch the series",
      feed: { playlistId: "PLcfEt8nvWSpU" },
    },
    {
      name: "Books in Motion",
      description: "Animated explainers of big ideas from books.",
      url: "https://www.youtube.com/@dobetterbebetter-1",
      linkLabel: "Visit channel",
      feed: { channelId: "UCRkaFq7oWfnJvQbgBBGwY5Q" },
    },
  ],

  architecture: [
    { name: "React / Next.js Micro-Frontends", tooltip: "Independently deployable UI modules composed at runtime via Module Federation." },
    { name: "API Gateway", tooltip: "Single entry point routing frontend requests to the right backend service." },
    { name: "Spring Boot Services", tooltip: "Java microservices handling business logic, each owning its own domain." },
    { name: "Data Layer", tooltip: "MongoDB, MySQL and PostgreSQL, with storage tuned to each service's needs." },
    { name: "AWS (EC2 / S3 / Lambda)", tooltip: "Hosting, storage and event-driven compute underneath the services." },
  ],

  socials: [
    { name: "GitHub", url: "https://github.com/knive35", iconName: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/kamesh35/", iconName: "linkedin" },
    { name: "Email", url: "mailto:kameshburde35@gmail.com", iconName: "mail" },
  ],

  email: "kameshburde35@gmail.com",
  resumeUrl: "/resume.pdf",
  leetcodeUsername: "burde",
  leetcodeUrl: "https://leetcode.com/u/burde/",
};
