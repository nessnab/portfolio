export type Project = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  overview: string;
  role: string;
  tech: string[];
  image: string;
  github?: string;
  live: string;
  features: string[];
  challenge: string;
  solution: string;
};

export const projects: Project[] = [
  {
    slug: "printout",
    number: "01",
    title: "PrintOut",
    shortTitle: "Print Service Management Dashboard",
    description:
      "A print service management dashboard for handling orders, payments, and daily business performance in one place.",
    overview:
      "PrintOut is a lightweight dashboard designed for a print service to manage customer orders, track payments, manage service pricing, and monitor daily business activity.",
    role: "Full-stack development",
    tech: [
      "React",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    image: "/projects/printout.png",
    features: [
      "Order management",
      "Payment tracking",
      "Service management",
      "Revenue overview",
      "Daily order summaries",
    ],
    challenge:
      "The goal was to replace a simple manual workflow with a more organized system while keeping the interface fast and easy to use during daily operations.",
    solution:
      "I designed a single-page dashboard that brings orders, services, payments, and business summaries into one workflow, with a mobile-first interface for practical day-to-day use.",
    live: "https://print-out.vercel.app/"
  },

  {
    slug: "monolog",
    number: "02",
    title: "MonoLog",
    shortTitle: "Team Progress & Work Logging System",
    description:
      "A team progress management system that gives managers a structured way to assign work, track progress, and review project activity.",
    overview:
      "MonoLog is a web application designed to improve visibility into team progress through structured project logs and recurring updates.",
    role: "Full-stack development with a focus on backend architecture",
    tech: [
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "React",
    ],
    image: "/projects/monolog.png",
    features: [
      "Workspace management",
      "Project organization",
      "Progress logging",
      "Role-based access",
      "Manager visibility",
    ],
    challenge:
      "The challenge was designing a structure that could keep team activity organized without turning progress reporting into a complicated task management system.",
    solution:
      "I structured the application around workspaces, projects, and logs, creating a simple flow for teams to record progress while giving managers a clearer overview of ongoing work.",
    live: "https://monolog-app.vercel.app/",
  },

  {
    slug: "habitin",
    number: "03",
    title: "HabitIn",
    shortTitle: "Habit Tracking Application",
    description:
      "A habit tracking application that helps users create routines, track consistency, and manage their daily habits.",
    overview:
      "HabitIn is a full-stack habit tracking application built around simple daily habit management and progress tracking.",
    role: "Full-stack development",
    tech: [
      "Node.js",
      "Express",
      "MongoDB",
      "React",
      "Tailwind CSS",
      "JWT",
    ],
    image: "/projects/habitin.png",
    features: [
      "User authentication",
      "Habit creation",
      "Habit tracking",
      "Progress management",
      "Protected user data",
    ],
    challenge:
      "The application needed a simple interaction model that made tracking habits easy while keeping user data separated and protected.",
    solution:
      "I built a server-rendered application with JWT authentication and MongoDB persistence, allowing users to securely manage their habits and track their progress.",
    live: "https://habitin.onrender.com/",
  },
];