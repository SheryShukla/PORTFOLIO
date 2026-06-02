import { Layout } from 'lucide-react';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Experience, Project, SkillCategory, Education, Certification } from "./types";

export const PERSONAL_INFO = {
  name: "Shery Shukla",
  role: "Full Stack Developer",
  tagline: "Building scalable web applications with Python, React, Django, Node.js, and AWS.",
  about: "I'm a Full Stack Developer with experience across frontend development, backend systems, cloud deployment, and UI/UX design. I enjoy building scalable products, clean architectures, and user-focused digital experiences.",
  email: "shery.shukla.777@gmail.com",
  linkedin: "https://linkedin.com/in/shery-shukla",
  github: "https://github.com/sheryshukla",
  phone: "+91 7772978527",
};

export const PROJECTS_DATA: Project[] = [
  {
    id: "project-1",
    title: "Cloud-Based Job Processing System",
    description: "A cloud-native, high-performance job processing ledger with robust worker queues, instant job execution tracking, hosted via AWS EC2 instances and backed by persistent Amazon S3 secure object storage.",
    tech: ["Django", "AWS EC2/S3", "REST APIs", "PostgreSQL"],
    githubUrl: "https://github.com/sheryshukla/cloud-job-processor",
    liveUrl: "https://cloud-job-processor.demo.dev",
    imageSeed: "cloud-server",
  },
  {
    id: "project-2",
    title: "Sparrow",
    description: "A comprehensive modern social media platform featuring robust JWT identity verification, interactive feed feeds, instant likes, threaded comments, and fluid, real-time client-to-client notifications.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    githubUrl: "https://github.com/sheryshukla/sparrow-social",
    liveUrl: "https://sparrow-social.demo.dev",
    imageSeed: "sparrow-app",
  },
  {
    id: "project-3",
    title: "The Food Hub",
    description: "An elegant, interactive online food ordering and culinary dispatch platform featuring a powerful menu catalog, live query filtering, shopping carts, and secure multi-tier order flow pipelines.",
    tech: ["Django", "Bootstrap", "SQLite", "MVT Pattern", "JavaScript"],
    githubUrl: "https://github.com/sheryshukla/the-food-hub",
    liveUrl: "https://food-hub.demo.dev",
    imageSeed: "food-hub",
  },
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Frontend Stack",
    skills: [
      { name: "React.js" },
      { name: "Tailwind CSS" },
      { name: "JavaScript" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Bootstrap" },
    ],
  },
  {
    title: "Backend Core",
    skills: [
      { name: "Python" },
      { name: "Django" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "JWT Authentication" },
    ],
  },
  {
    title: "Cloud Infrastructure & Tools",
    skills: [
      { name: "AWS" },
      { name: "Git & GitHub" },
      { name: "Postman API testing" },
      { name: "Vercel" },
      { name: "Netlify" },
    ],
  },
  {
    title: "Core Computer Science",
    skills: [
      { name: "DSA" },
      { name: "OOPs" },
      { name: "Operating Systems" },
      { name: "Computer Networks" },
      { name: "Software Engineering" },
    ],
  },
  {
    title: "Database Engines",
    skills: [
      { name: "MySQL" },
      { name: "MongoDB" },
    ],
  },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "exp-1",
    role: "Full Stack Developer Intern",
    company: "NullClass Technology",
    duration: "Feb 2026 – Apr 2026",
    achievements: [
      "Engineered reliable server-side REST APIs utilizing Django Rest Framework, leading to 25% faster secure client communications.",
      "Optimized client-side state engines in React.js, reducing redundant virtual DOM render cycles and bolstering responsive interface frame rates.",
      "Integrated AWS cloud endpoints to facilitate secure bulk uploads and file distribution pipelines across multiple internal systems.",
    ],
  },
  {
    id: "exp-2",
    role: "Frontend Developer Intern",
    company: "MurphTech Solutions",
    duration: "Mar 2024 – Apr 2024",
    achievements: [
      "Re-architected legacy web dashboards into sleek, modern component structures utilizing React.js and Tailwind CSS utility layers.",
      "Collaborated with product teams to refine critical UX touchpoints, dramatically decreasing bounce rates across multi-screen flows.",
      "Conducted rigorous localized visual testing ensuring complete cross-device fidelity, fluid mobile breakpoints, and accessibility standards.",
    ],
  },
  {
    id: "exp-3",
    role: "UI/UX Designer Intern",
    company: "Raycast Technologies",
    duration: "Jan 2024 – Mar 2024",
    achievements: [
      "Designed clean high-fidelity vector mockups and immersive interactive prototypes using atomic spacing systems inside Figma.",
      "Identified and mitigated visual user-interface friction blocks through extensive layout analysis and key usability testing cohorts.",
      "Shipped detailed design redlines and asset packages to frontend teams, expediting pipeline handoffs by 30%.",
    ],
  },
  {
    id: "exp-4",
    role: "WordPress Website Designer Intern",
    company: "Global Synergizers",
    duration: "Aug 2023 – Oct 2023",
    achievements: [
      "Built, tailored, and managed custom fully responsive business portals, e-commerce stores, and high-converting marketing landers.",
      "Enforced rigid SEO guidelines, streamlined asset delivery, and minimized script weights to yield 90+ Lighthouse performance scores.",
      "Maintained constant dialogue with business clients to resolve theme styling requests and secure seamless plugin integration updates.",
    ],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    id: "edu-1",
    degree: "MCA (Master of Computer Applications)",
    institution: "SCSIT DAVV, Indore, MP",
    duration: "2024 – 2026",
    details: "Coursework in Software Engineering, Enterprise Cloud Computing, Database Administration, and Full-Stack Architecture.",
  },
  {
    id: "edu-2",
    degree: "BCA (Bachelor of Computer Applications)",
    institution: "BSSS College, Bhopal, MP",
    duration: "2021 – 2024",
    details: "Graduated and Developed a foundational core in Data Structures, Object-Oriented Methods, Database Design, and Web Design paradigms.",
  },
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: "cert-1",
    title: "100 Days of Code: Complete Python Pro Bootcamp",
    issuer: "Udemy / Dr. Angela Yu",
    description: "Intensive training program mastering scripting, security configurations, advanced APIs, data structures, and Flask.",
  },
  {
    id: "cert-2",
    title: "College Hackathon Participation Certificate",
    issuer: "SCSIT DAVV Techfest",
    description: "Created a fullstack application with my team and received Certification in college level hackathon.",
  },
  {
    id: "cert-3",
    title: "Capacity Building & Personality Development Program",
    issuer: "BSSS Career Development Cell",
    description: "Equipped with masteries in technical communications, presentation graphics, cross-functional leadership, and industry engagement strategies.",
  },
];
