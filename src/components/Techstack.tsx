const technologies = [
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "React",
  "PostgreSQL",
  "Prisma",
  "Supabase",
];

export default function TechStack() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Tech I work with
          </p>

          <div className="flex max-w-3xl flex-wrap gap-x-6 gap-y-3 sm:justify-end">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="text-sm font-medium"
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