export type Link = { label: string; href: string };

export type Role = {
  company: string;
  companyUrl?: string;
  title: string;
  location?: string;
  start: string;
  end: string;
  summary?: string;
  points: string[];
  stack: string[];
};

export type Project = {
  name: string;
  tagline: string;
  problem: string;
  built: string;
  stack: string[];
  links: Link[];
  status?: string;
  kind: "mobile" | "web" | "backend" | "iot";
};

export const site = {
  url: "https://www.kashishjain.dev",
  name: "Kashish Jain",
  role: "Full stack software engineer",
  location: "India",
  headline: "I build reliable backend systems and the products around them.",
  intro:
    "Three years building and shipping production web apps, from data models and APIs to the screens that use them. I care about clean APIs, well-tested code and systems that are boring to operate.",
  email: "jainabhishek7204@gmail.com",
  resume: "https://links.kashishjain.dev/resume",
  description:
    "Kashish Jain is a full stack software engineer who leans backend, with three years of experience building and shipping production web apps.",
  analyticsId: "G-49SWEXX2BG",
};

export const socials: Link[] = [
  { label: "GitHub", href: "https://github.com/Kashishjain04" },
  { label: "LinkedIn", href: "https://links.kashishjain.dev/linkedin" },
];

export const highlights = [
  { figure: "3 years", label: "Professional software engineering" },
  { figure: "Full stack", label: "Backend-first, comfortable across the UI" },
  { figure: "Shipped", label: "Live apps on the web and the App Store" },
];

export const about = {
  paragraphs: [
    "I'm a full stack software engineer who leans backend. I enjoy designing the data model, the API and the background jobs behind a feature, and I'm comfortable carrying it through to the screen.",
    "I started out building web and mobile apps through internships and side projects. For the last three years I've shipped production software in an Agile team that practised TDD and pair programming.",
  ],
  outside: "Outside work, I'm usually on a long EV road trip or at the gym.",
  now: [
    "Building Chargebook, my EV charging log app, now on the App Store.",
    "Going deeper on system design and event-driven backends.",
  ],
};

export const experience: Role[] = [
  {
    company: "Dreamspring",
    title: "Software Engineer",
    location: "Bengaluru",
    start: "Aug 2023",
    end: "Oct 2026",
    summary: "Full stack engineer on a fintech platform, focused on backend services and third-party financial integrations.",
    points: [
      "Built and maintained features across a Rails + React platform backed by PostgreSQL and Redis.",
      "Worked on the TransUnion credit bureau integration and on bank account linking through Plaid.",
      "Worked on ACH payment flows with Stripe.",
      "Worked with Kafka event streams and AWS (EC2, S3), and moved background jobs from Sidekiq to Solid Queue with the team.",
      "Practised TDD and pair programming in an Agile team, shipping through CI/CD with Jira, Confluence and GitHub.",
    ],
    stack: ["Ruby on Rails", "React", "PostgreSQL", "Redis", "Kafka", "Solid Queue", "AWS"],
  },
  {
    company: "Roro Solutions",
    title: "iOS Developer Intern",
    start: "Jun 2022",
    end: "Dec 2022",
    points: [
      "Built 5 to 6 hands-on iOS projects in SwiftUI.",
      "Worked on Eyrus, a client project.",
    ],
    stack: ["Swift", "SwiftUI"],
  },
  {
    company: "BeyondExams",
    companyUrl: "https://beyondexams.org",
    title: "Full Stack Developer Intern",
    start: "Sep 2021",
    end: "Dec 2021",
    points: [
      "Built Sparky Science Lab, a science learning web app.",
      "Added UI features to the beyondexams.org homepage.",
    ],
    stack: ["React", "Firebase"],
  },
  {
    company: "Siren-24",
    title: "React Developer Intern",
    start: "Jun 2021",
    end: "Aug 2021",
    points: [
      "Redesigned the UI and UX of the Siren24 mobile app.",
      "Fixed bugs in the React web admin panel.",
    ],
    stack: ["React", "React Native", "Node.js", "Firebase"],
  },
  {
    company: "USS ACM Student Chapter",
    title: "Full Stack Web Developer",
    start: "Jun 2021",
    end: "Feb 2022",
    points: [
      "Built a full stack dashboard and led the React sub-team.",
      "Helped the chapter website win ACM's Outstanding Chapter Website Award.",
    ],
    stack: ["React", "PHP", "SQL"],
  },
];

export const featured: Project[] = [
  {
    name: "Chargebook",
    tagline: "EV charging log for iPhone",
    kind: "mobile",
    status: "Live on the App Store",
    problem: "EV owners rarely know what charging really costs once home and public sessions mix.",
    built: "An app to log every charging session and get a complete analysis of your charging over time.",
    stack: ["React Native", "TypeScript", "Postgres", "SQLite", "Vercel Analytics", "Sentry"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/in/app/chargebook/id6834331784" },
      { label: "Website", href: "https://chargebook.in" },
    ],
  },
  {
    name: "Links",
    tagline: "Link shortener with QR codes and analytics",
    kind: "backend",
    status: "Runs my own short links",
    problem: "Sharing long links on a resume or a slide is clumsy, and free shorteners hide the analytics.",
    built: "A shortener with cookie-based auth, QR code generation and a click analytics dashboard, backed by MongoDB.",
    stack: ["Next.js", "MongoDB", "Redux", "Tailwind CSS"],
    links: [
      { label: "Live", href: "https://links.kashishjain.dev" },
    ],
  },
];

export const moreProjects: Project[] = [
  {
    name: "Tank overflow alarm",
    tagline: "Wi-Fi alerts from a water tank alarm",
    kind: "iot",
    problem: "",
    built: "An ESP8266 that listens to an existing overflow alarm and sends a phone notification through IFTTT.",
    stack: ["ESP8266", "C++", "IFTTT"],
    links: [],
  },
];

export const earlierWork: Link[] = [];

export const skills: { area: string; items: string[] }[] = [
  { area: "Backend", items: ["Ruby on Rails", "Node.js", "Express", "REST APIs", "GraphQL", "Kafka", "Sidekiq", "Solid Queue"] },
  { area: "Data", items: ["PostgreSQL", "Redis", "MongoDB", "Firebase", "SQL"] },
  { area: "Languages", items: ["Ruby", "TypeScript", "JavaScript", "C++"] },
  { area: "Frontend and mobile", items: ["React", "Next.js", "Redux", "Tailwind CSS", "React Native"] },
  { area: "Cloud and tooling", items: ["AWS EC2", "AWS S3", "CI/CD", "Git and GitHub", "Linux", "Vercel"] },
  { area: "Practices", items: ["TDD", "Pair programming", "Agile", "Code review"] },
];

export const education = [
  {
    school: "University School of Information, Communication and Technology (USICT), GGSIPU",
    degree: "B.Tech in Computer Science and Engineering",
    place: "Delhi",
    years: "2019 to 2023",
  },
];

export const recognition = [ "ACM Outstanding Chapter Website Award, as part of the USS ACM Student Chapter web team." ];
