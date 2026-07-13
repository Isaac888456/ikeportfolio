import { config } from "dotenv";
config({ path: ".env.local" });

import { connectToDatabase } from "../src/lib/mongodb";
import { Profile } from "../src/models/Profile";
import { Skill } from "../src/models/Skill";
import { Service } from "../src/models/Service";
import { Experience } from "../src/models/Experience";
import { Education } from "../src/models/Education";
import { Certification } from "../src/models/Certification";
import { Technology } from "../src/models/Technology";
import { Project } from "../src/models/Project";
import { Testimonial } from "../src/models/Testimonial";
import { SiteSettings } from "../src/models/SiteSettings";
import type { Model } from "mongoose";

async function seedIfEmpty<T>(
  model: Model<T>,
  docs: Record<string, unknown>[],
  label: string
) {
  const count = await model.estimatedDocumentCount();
  if (count > 0) {
    console.log(`- ${label}: skipped (${count} existing)`);
    return;
  }
  await model.insertMany(docs);
  console.log(`- ${label}: inserted ${docs.length}`);
}

async function main() {
  await connectToDatabase();

  // Profile (singleton) — always kept in sync.
  await Profile.findOneAndUpdate(
    { key: "primary" },
    {
      $set: {
        fullName: "Isaac Gyasi",
        role: "Full-Stack Software Engineer",
        tagline:
          "I design and build production web applications end to end — from data models to polished interfaces.",
        bio: [
          "I'm a full-stack engineer focused on the JavaScript and TypeScript ecosystem. I enjoy turning ambiguous ideas into reliable, well-structured products that hold up in production.",
          "My day-to-day spans Next.js and React on the front end, Node.js and MongoDB on the back end, and the deployment and observability work that keeps everything running. I care about clean architecture, sensible tests, and interfaces that feel effortless to use.",
        ],
        heroBadge: "available for work",
        heroHeadline: "I build reliable web systems,",
        heroHighlight: "from database to interface.",
        heroSubheading:
          "Full-stack engineer specializing in Next.js, TypeScript, and MongoDB. I design, ship, and maintain production applications end to end.",
        location: "Accra, Ghana",
        email: "gyasiisaac52@gmail.com",
        phone: "",
        availableForWork: true,
        yearsExperience: 3,
        socials: {
          github: "https://github.com/",
          linkedin: "https://linkedin.com/",
          twitter: "",
          whatsapp: "",
        },
      },
      $setOnInsert: { key: "primary" },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log("- Profile: upserted");

  await seedIfEmpty(
    Skill,
    [
      { name: "React", category: "Frontend", level: 92, order: 1 },
      { name: "Next.js", category: "Frontend", level: 90, order: 2 },
      { name: "TypeScript", category: "Frontend", level: 88, order: 3 },
      { name: "Tailwind CSS", category: "Frontend", level: 90, order: 4 },
      { name: "Node.js", category: "Backend", level: 87, order: 1 },
      { name: "Express", category: "Backend", level: 82, order: 2 },
      { name: "REST & API design", category: "Backend", level: 85, order: 3 },
      { name: "Authentication", category: "Backend", level: 80, order: 4 },
      { name: "MongoDB", category: "Database & DevOps", level: 86, order: 1 },
      { name: "Mongoose", category: "Database & DevOps", level: 84, order: 2 },
      { name: "Git & CI/CD", category: "Database & DevOps", level: 82, order: 3 },
      { name: "Vercel & Docker", category: "Database & DevOps", level: 78, order: 4 },
    ],
    "Skills"
  );

  await seedIfEmpty(
    Service,
    [
      {
        title: "Full-Stack Web Apps",
        description:
          "End-to-end applications with Next.js, TypeScript, and MongoDB — from schema design to deployment.",
        icon: "Code2",
        order: 1,
      },
      {
        title: "API Development",
        description:
          "Well-documented, secure REST APIs with authentication, validation, and sensible error handling.",
        icon: "Server",
        order: 2,
      },
      {
        title: "Database Design",
        description:
          "Modeling, indexing, and optimizing MongoDB schemas for correctness and performance.",
        icon: "Database",
        order: 3,
      },
      {
        title: "UI Engineering",
        description:
          "Accessible, responsive interfaces with clean design systems and thoughtful motion.",
        icon: "Palette",
        order: 4,
      },
      {
        title: "Deployment & DevOps",
        description:
          "CI/CD pipelines, environment configuration, and reliable deployments on Vercel and beyond.",
        icon: "Cloud",
        order: 5,
      },
      {
        title: "Performance & SEO",
        description:
          "Core Web Vitals, metadata, and search-friendly rendering to help your product get found.",
        icon: "Gauge",
        order: 6,
      },
    ],
    "Services"
  );

  await seedIfEmpty(
    Experience,
    [
      {
        role: "Full-Stack Developer",
        company: "Freelance",
        location: "Remote",
        startDate: new Date("2023-01-01"),
        endDate: null,
        description:
          "Design and ship web applications for clients across e-commerce, education, and services.",
        highlights: [
          "Delivered production Next.js apps with MongoDB backends and secure admin dashboards.",
          "Set up CI/CD and deployment workflows that cut release time significantly.",
        ],
        order: 1,
      },
      {
        role: "Frontend Developer",
        company: "Studio Project",
        location: "Accra, Ghana",
        startDate: new Date("2022-01-01"),
        endDate: new Date("2022-12-31"),
        description:
          "Built responsive, accessible interfaces and reusable component libraries.",
        highlights: [
          "Implemented design systems with Tailwind CSS and Framer Motion.",
          "Improved page performance and accessibility across key flows.",
        ],
        order: 2,
      },
    ],
    "Experience"
  );

  await seedIfEmpty(
    Education,
    [
      {
        institution: "University",
        degree: "BSc",
        field: "Computer Science",
        startDate: new Date("2018-09-01"),
        endDate: new Date("2022-07-31"),
        description:
          "Focused on software engineering, algorithms, and web technologies.",
        order: 1,
      },
    ],
    "Education"
  );

  await seedIfEmpty(
    Certification,
    [
      {
        name: "Full-Stack Web Development",
        issuer: "Online Academy",
        issueDate: new Date("2022-06-01"),
        credentialUrl: "",
        order: 1,
      },
      {
        name: "MongoDB for Developers",
        issuer: "MongoDB University",
        issueDate: new Date("2023-03-01"),
        credentialUrl: "",
        order: 2,
      },
    ],
    "Certifications"
  );

  await seedIfEmpty(
    Technology,
    [
      { name: "React", category: "Frontend", order: 1 },
      { name: "Next.js", category: "Frontend", order: 2 },
      { name: "TypeScript", category: "Frontend", order: 3 },
      { name: "Tailwind CSS", category: "Frontend", order: 4 },
      { name: "Framer Motion", category: "Frontend", order: 5 },
      { name: "Node.js", category: "Backend", order: 1 },
      { name: "Express", category: "Backend", order: 2 },
      { name: "Auth.js", category: "Backend", order: 3 },
      { name: "Zod", category: "Backend", order: 4 },
      { name: "MongoDB", category: "Database", order: 1 },
      { name: "Mongoose", category: "Database", order: 2 },
      { name: "Git", category: "DevOps & Tools", order: 1 },
      { name: "Docker", category: "DevOps & Tools", order: 2 },
      { name: "Vercel", category: "DevOps & Tools", order: 3 },
      { name: "Cloudinary", category: "DevOps & Tools", order: 4 },
    ],
    "Technologies"
  );

  await seedIfEmpty(
    Project,
    [
      {
        title: "Commerce Dashboard",
        slug: "commerce-dashboard",
        summary:
          "An admin dashboard for managing products, orders, and customers with real-time metrics.",
        content:
          "Commerce Dashboard is a full-stack management panel built with Next.js and MongoDB.\n\nIt provides CRUD for the product catalog, order tracking, and customer records, plus a metrics overview. Authentication protects the admin area, and all data is served from a well-indexed MongoDB backend.",
        category: "Web App",
        tags: ["dashboard", "ecommerce", "admin"],
        technologies: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
        liveUrl: "",
        repoUrl: "",
        featured: true,
        published: true,
        order: 1,
      },
      {
        title: "Task Flow API",
        slug: "task-flow-api",
        summary:
          "A REST API for task and project management with authentication and role-based access.",
        content:
          "Task Flow API is a Node.js and Express service backed by MongoDB.\n\nIt exposes documented REST endpoints for projects, tasks, and users, with JWT authentication, request validation, and role-based permissions. Designed to be consumed by any frontend.",
        category: "API",
        tags: ["api", "rest", "auth"],
        technologies: ["Node.js", "Express", "MongoDB", "Zod"],
        liveUrl: "",
        repoUrl: "",
        featured: true,
        published: true,
        order: 2,
      },
      {
        title: "Portfolio Platform",
        slug: "portfolio-platform",
        summary:
          "A CMS-driven portfolio where every section is editable from a private dashboard.",
        content:
          "This platform powers a personal portfolio with a content management dashboard.\n\nProjects, skills, and profile details are all editable without touching code, with image uploads handled through Cloudinary and content stored in MongoDB.",
        category: "Web App",
        tags: ["cms", "portfolio", "nextjs"],
        technologies: ["Next.js", "MongoDB", "Auth.js", "Cloudinary"],
        liveUrl: "",
        repoUrl: "",
        featured: true,
        published: true,
        order: 3,
      },
      {
        title: "Learning Tracker",
        slug: "learning-tracker",
        summary:
          "A responsive app for tracking courses, progress, and study streaks.",
        content:
          "Learning Tracker helps users organize their study goals.\n\nIt features progress visualizations, streak tracking, and a clean, responsive UI built with React and Tailwind CSS.",
        category: "UI/UX",
        tags: ["education", "ui", "react"],
        technologies: ["React", "TypeScript", "Tailwind CSS"],
        liveUrl: "",
        repoUrl: "",
        featured: false,
        published: true,
        order: 4,
      },
    ],
    "Projects"
  );

  await seedIfEmpty(
    Testimonial,
    [
      {
        name: "Ama Boateng",
        role: "Product Manager",
        company: "Nimbus Labs",
        quote:
          "Isaac took a rough brief and delivered a polished, reliable product. Communication was clear throughout, and the code was clean enough that our team picked it up with zero friction.",
        avatarUrl: "",
        published: true,
        order: 1,
      },
      {
        name: "Daniel Osei",
        role: "Founder",
        company: "MarketMint",
        quote:
          "He rebuilt our platform end to end and it's been rock solid since launch. Thoughtful about architecture, fast to ship, and genuinely easy to work with.",
        avatarUrl: "",
        published: true,
        order: 2,
      },
    ],
    "Testimonials"
  );

  // Site settings (singleton) — created once if missing.
  await SiteSettings.findOneAndUpdate(
    { key: "primary" },
    {
      $setOnInsert: {
        key: "primary",
        siteTitle: "INKG Portfolio — Isaac Gyasi",
        siteDescription:
          "Full-stack engineer specializing in Next.js, TypeScript, and MongoDB. Portfolio, projects, and contact.",
        keywords: [
          "Isaac Gyasi",
          "full-stack developer",
          "Next.js",
          "TypeScript",
          "MongoDB",
          "portfolio",
        ],
        ogImage: "",
        footerText: "",
        maintenanceMode: false,
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log("- SiteSettings: ensured");

  console.log("Content seed complete.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Content seed failed:", error);
    process.exit(1);
  });
