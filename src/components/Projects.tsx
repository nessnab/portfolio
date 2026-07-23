import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="work"
      className="border-t border-border"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-14 sm:px-8 sm:py-14 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted">
              Selected work
            </p>

            <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Things I've built.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-muted">
            A selection of applications and systems I've designed
            and built.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid gap-x-6 gap-y-16 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}