// All the words on the site live here. Update this file, not the components.
import akdamShot from "./assets/akdam.webp";
import menuShot from "./assets/menu.webp";
import counselorsShot from "./assets/counselors.webp";

export const profile = {
  name: "Anan Qrareya",
  role: "R&D Engineer (Full Stack)",
  company: "Freightos",
  location: "Ramallah, Palestine",
  /** The first paragraph is the lead line; the rest are shown quieter under it. */
  intro: [
    "I'm a full stack engineer at Freightos, building with Java and Spring on the backend and React on the frontend.",
    "I started here as an intern and built our in-house feature flag service, which replaced LaunchDarkly and now runs across the company's services. Today I own features end to end, from the requirements to the release.",
  ],
  email: "ananqrareya@gmail.com",
  phone: "+970 59-737-6520",
  cv: "/Anan-Qrareya-CV.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/anan-qrareya-31213a283/",
    github: "https://github.com/ananqrareya",
    whatsapp: "https://wa.me/970597376520",
  },
};

export type Point = { title: string; detail: string };

export type Role = {
  title: string;
  period: string;
  context: string;
  /** The one line shown when the quick-read flag is on. */
  summary: string;
  points: Point[];
  tools: string[];
};

export type Job = {
  company: string;
  place: string;
  type: string;
  roles: Role[];
};

export const experience: Job[] = [
  {
    company: "Freightos",
    place: "Ramallah, Palestine",
    type: "Hybrid",
    roles: [
      {
        title: "R&D Engineer (Full Stack)",
        period: "Mar 2026 – Present",
        context:
          "Magna team, on Shipsta Procure: a freight procurement platform that shippers use to run tenders with carriers.",
        summary:
          "Own product features end to end on a large Java, Spring and React codebase, from requirements to release.",
        points: [
          {
            title: "Features end to end",
            detail: "Requirements with product, the design document, the API contract with the frontend, then build, test and release.",
          },
          {
            title: "A large, live codebase",
            detail: "Add to a long-lived Java and Spring codebase without breaking what other teams rely on, including schema changes and data migrations.",
          },
          {
            title: "Reporting over big data",
            detail: "Build the backend and reporting over large PostgreSQL datasets, and the frontend for it in React, Redux Toolkit and AG Grid.",
          },
          {
            title: "Across teams",
            detail: "Work with a separate approval service, email notifications and production releases with the site reliability team. Review teammates' pull requests.",
          },
          {
            title: "AI coding tools",
            detail: "Set up how the team uses AI coding tools on this codebase. Nobody asked for it; my lead then made it the team's way of working.",
          },
        ],
        tools: ["Java", "Spring", "PostgreSQL", "React", "Redux Toolkit", "AG Grid", "Claude Code"],
      },
      {
        title: "R&D Engineer Intern",
        period: "Oct 2025 – Feb 2026",
        context: "Feature flag service: the company's own replacement for LaunchDarkly, now in production.",
        summary:
          "Built an in-house feature flag service and moved 12 services onto it, so the company could drop LaunchDarkly.",
        points: [
          {
            title: "Built from nothing",
            detail: "With one other engineer: the architecture, data model, rules engine, evaluation APIs and Google single sign-on.",
          },
          {
            title: "In production",
            detail: "Used every day by the engineering team, which let the company drop LaunchDarkly and save its subscription cost.",
          },
          {
            title: "12 services moved",
            detail: "Moved 12 services off LaunchDarkly, including the biggest codebases, and planned how to handle rules the new service could not express.",
          },
          {
            title: "Interface, tests and guide",
            detail: "Rebuilt the web interface on the company design system on my own initiative, added Playwright tests, and wrote the adoption guide other teams follow.",
          },
        ],
        tools: ["Rules engine", "REST APIs", "Google SSO", "Playwright", "Design system"],
      },
    ],
  },
  {
    company: "Involink",
    place: "Amman, Jordan",
    type: "Hybrid, part time",
    roles: [
      {
        title: "Junior Backend Developer",
        period: "Apr 2025 – Aug 2025",
        context: "Invoicing and payments platform shared by many merchants.",
        summary: "Built invoicing, subscriptions and a payment gateway integration in Node.js and PostgreSQL.",
        points: [
          {
            title: "Invoicing and subscriptions",
            detail: "Built these parts of the platform with Node.js, Express and Sequelize on PostgreSQL.",
          },
          {
            title: "Background work and live updates",
            detail: "Added Redis caching and a Bull job queue so slow work ran in the background, plus live notifications with Socket.IO.",
          },
          {
            title: "Payments",
            detail: "Connected the UWallet (Umniah) payment gateway, and agreed the APIs with the React frontend team.",
          },
        ],
        tools: ["Node.js", "Express", "Sequelize", "PostgreSQL", "Redis", "Bull", "Socket.IO"],
      },
    ],
  },
  {
    company: "ASAL Technologies",
    place: "Rawabi, Palestine",
    type: "Hybrid, 400 hour internship",
    roles: [
      {
        title: "Backend Developer, Internship",
        period: "Oct 2024 – Feb 2025",
        context: "Backend internship programme in a small agile team.",
        summary: "Built REST APIs with FastAPI and PostgreSQL, and made slow queries faster.",
        points: [
          {
            title: "REST APIs",
            detail: "Built APIs with Python and FastAPI, and designed the PostgreSQL tables behind them.",
          },
          {
            title: "Faster queries",
            detail: "Made slow database queries faster, working in a small team on a shared GitHub workflow.",
          },
        ],
        tools: ["Python", "FastAPI", "PostgreSQL", "GitHub"],
      },
    ],
  },
];

export const fusion = {
  facts: [
    { value: "12 services moved", label: "Off LaunchDarkly, including the company's biggest codebases." },
    { value: "Subscription cost saved", label: "The company no longer pays for LaunchDarkly." },
    { value: "Used every day", label: "In production with the engineering team." },
  ],
  problem:
    "Freightos paid for LaunchDarkly to turn features on and off across its services. The team wanted to own that instead of renting it.",
  built:
    "With one other engineer I built it from nothing: the data model, a rules engine that decides who gets which variation, the APIs services call, and a web interface behind Google sign-in, later rebuilt on the company design system with Playwright tests.",
  migration:
    "Some LaunchDarkly rules had no direct equivalent, so I planned each one before switching, then wrote the guide other teams follow to adopt the service.",
};

export type Project = {
  name: string;
  year?: string;
  description: string;
  stackNote?: string;
  image?: { src: string; alt: string; shape: "wide" | "tall" };
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Akdam Group property website and agent portal",
    year: "2025",
    description:
      "Live company site and dashboard for a construction group in Turkey and Cyprus. It lists projects and properties, and runs a portal that signs up agents, links them to properties, and tracks and rates them. The interface works in more than one language.",
    image: { src: akdamShot, alt: "Akdam Group home page showing a residential project with a pool", shape: "wide" },
    links: [{ label: "Visit site", href: "https://akdamgroup.com/" }],
  },
  {
    name: "Restaurant ordering and reservations",
    year: "2026",
    description:
      "Mobile-first web app for delivery orders and table bookings. It keeps track of what is available and how many people each table seats. Diners order at the table by scanning a QR code; staff manage the menu, tables and incoming orders from a dashboard.",
    image: { src: menuShot, alt: "Restaurant app start screen with Order Delivery and Reserve a Table buttons", shape: "tall" },
    links: [{ label: "Visit site", href: "https://staging.menu-hk.com/" }],
  },
  {
    name: "Counselors law office website",
    year: "2025",
    description:
      "Live website for a law office, with full Arabic right-to-left support. The client edits their own text, images and links from the page itself, without a developer. It presents the office's services, selected cases and results, and sends visitors straight to WhatsApp to book a consultation.",
    image: { src: counselorsShot, alt: "Counselors law office home page in Arabic, with the office logo and a book-a-consultation button", shape: "wide" },
    links: [{ label: "Visit site", href: "https://www.counselorsforlaw.com/" }],
  },
  {
    name: "Healthcare management system",
    year: "2025",
    description:
      "Graduation project connecting patients, doctors, labs and pharmacies: appointments, medical records, live chat and video, secure sign-in and identity checks.",
    links: [
      { label: "View code", href: "https://github.com/ananqrareya/HealthCare" },
      { label: "Watch demo", href: "https://vimeo.com/1072826387" },
    ],
  },
];

export const earlierWork = [
  {
    name: "Role-based content management API",
    note: "FastAPI and PostgreSQL, built during the ASAL internship.",
    href: "https://github.com/ananqrareya/Role-Based-Content-Management-System-CMS-",
    label: "View code",
  },
  {
    name: "Social media API",
    note: "Spring Boot: auth, profiles, posts, comments, likes and follows.",
    href: "https://github.com/ananqrareya/SOCAILMEDIA-API-s",
    label: "View code",
  },
];

/** `core` is what I use every day; it is shown first and highlighted. */
export const skills: { group: string; note: string; core: string[]; items: string[] }[] = [
  {
    group: "Backend",
    note: "Services and APIs, mostly in Java and Spring.",
    core: ["Java", "Spring Boot"],
    items: ["Java", "Spring Boot", "Spring Security", "Hibernate", "JPA", "Node.js", "Express", "Python", "FastAPI", "REST APIs", "OpenAPI and Swagger", "OAuth2", "OpenID Connect", "JWT"],
  },
  {
    group: "Data",
    note: "Schemas, migrations and fast queries over large tables.",
    core: ["PostgreSQL", "SQL"],
    items: ["PostgreSQL", "MySQL", "SQL", "Flyway", "Redis", "Stored procedures", "Query tuning"],
  },
  {
    group: "Frontend",
    note: "Data-heavy screens in React and TypeScript.",
    core: ["React", "TypeScript", "Redux Toolkit"],
    items: ["React", "Redux Toolkit", "React Query", "AG Grid", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    group: "Testing and tooling",
    note: "Tests, builds and the team's day-to-day workflow.",
    core: ["JUnit", "Playwright", "Docker", "Git", "Claude Code"],
    items: ["JUnit", "Mockito", "Playwright", "Maven", "Docker", "Git", "Bitbucket", "Jira", "Confluence", "WildFly", "Continuous integration", "Claude Code"],
  },
];

export const education = {
  school: "Palestine Technical University – Kadoorie (PTUK)",
  degree: "Bachelor of Engineering in Computer Engineering",
  period: "Sep 2020 – Jan 2025",
  coursework:
    "Data structures, algorithms, databases, operating systems, software engineering, object-oriented programming in Java and C++.",
};

export const certifications = [
  { name: "Backend Development Internship Certificate, 400 hours", issuer: "ASAL Technologies", date: "Feb 2025" },
  { name: "Frontend Development Course", issuer: "Knowledge Academy", date: "Mar – Aug 2024" },
  { name: "Spring Boot 3, Spring 6 and Hibernate", issuer: "Udemy", date: "Nov 2023 – Mar 2024" },
];
