const technologies = [
  "JavaScript", 
  "TypeScript",
  "Node.js",
  "Express.js",
  "PostgreSQL", 
  "Prisma",
  "MongoDB", 
  "Mongoose",
  "Supabase",
  "React",
  "Vite",
  "Tailwind CSS",
  "shadcn/ui",
  "Git", 
  "GitHub", 
  "GitHub Actions (Basic CI)",
  "Postman" 
];

export default function TechStack() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="gap-8 sm:flex-row sm:items-center sm:justify-between justify-center">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Tech I work with
          </p>
          <div className="flex w-full flex-wrap items-center justify-center gap-x-9 gap-y-3">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-md font-medium text-center"
                >
                  {tech}
                </span>
              ))}
          </div>
        </div>

      </div>
    </section>
  );
}