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
  challenge: string[];
  solution: string[];
  whatILearned: string[];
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
      "Expense tracking",
      "Service management",
      "Revenue overview",
      "Daily revenues and expenses summaries",
    ],
    challenge: [
      "Small print businesses often handle orders and calculations manually, making it difficult to keep track of daily transactions and quickly understand how the business is performing.",

      "When orders, services and expenses are managed separately, even simple questions—such as how much revenue was generated today—can require manual calculation."
    ],
    solution: [
      "PrintOut brings the core operations of a print service into one simple dashboard.",

      "Staff can record customer orders, select printing services, specify quantities, and automatically calculate the total based on each service's pricing structure. Expense can be tracked alongside each order, while the dashboard summarizes key financial information such as daily revenue, expenses, and profit.",

      "The system is designed around the day-to-day workflow of a small print business, keeping essential information accessible without adding unnecessary complexity."
    ],
    whatILearned: [
      "This project gave me experience translating real business requirements into a working application.",

      "Instead of building a project purely as a technical exercise, I had to think about how the system would actually be used day-to-day, including how orders should be recorded, how pricing should be calculated, and how information should be presented clearly.",

      "It also taught me the importance of keeping the scope focused and prioritizing features that directly solve the user's needs."
    ],
    live: "https://print-out.vercel.app/",
    github: "https://github.com/nessnab/print_out"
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
      "Members Management",
    ],
    challenge: [
      "In team environments, understanding what everyone is currently working on can be difficult. Progress updates may be spread across conversations, making it harder for managers to understand project status without repeatedly asking for updates.",

      "MonoLog was designed to create a structured space where teams can organize their work and maintain a clear record of ongoing progress."
    ],
    solution: [
      "MonoLog organizes work into a simple hierarchy of Workspaces → Projects → Logs.",

      "Managers can organize projects within a workspace, while team members record their progress through structured logs. Instead of relying on scattered updates, each project builds a continuous history of what has been worked on and what has changed over time.",

      "The result is a clearer view of project activity that allows managers to follow progress without constantly interrupting team members for status updates.",
    ],
    whatILearned: [
      "MonoLog became an opportunity to work more deeply with TypeScript, relational databases, Prisma, and backend architecture.",

      "The project also pushed me to think more carefully about data relationships, API design, authentication, and how backend systems should be structured around the actual needs of users.",
    ],
    live: "https://monolog-app.vercel.app/",
    github: "https://github.com/nessnab/MonoLog",
  },

  {
    slug: "habitin",
    number: "03",
    title: "HabitIn",
    shortTitle: "Habit Tracking Application",
    description:
      "A full-stack habit tracking application that helps users build consistency by creating, tracking, and managing daily habits.",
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
      "Habit creation",
      "Habit time-tracking",
      "Habit management",
      "User authentication",
      "Protected user data",
    ],
    challenge:[
      "Building healthy habits is difficult when progress is difficult to see and daily routines lack a clear structure. Many people start with good intentions but struggle to maintain consistency over time.",

      "HabitIn was designed to provide a simple way for users to organize their habits, track their daily progress, and build a more consistent routine.",
    ],
    solution: [
      "HabitIn provides a centralized space where users can create and manage personal habits and track their progress over time.",

      "The application keeps the experience focused on the core habit-building workflow: defining what to work on, recording daily progress, and maintaining consistency.",

      "By keeping habit tracking simple and accessible, HabitIn helps users turn their goals into repeatable daily actions.",
    ],
    whatILearned: [
      "This project gave me hands-on experience with building a complete application from the backend to the interface. I learned how to structure APIs, work with MongoDB, implement authentication with JWT, and connect user actions to persistent data.",

      "It also became the foundation for my transition toward backend development, where I became increasingly interested in understanding how applications work behind the scenes.",
    ],
    live: "https://habitin.onrender.com/",
    github: "https://github.com/nessnab/HabitIn",
  },
];