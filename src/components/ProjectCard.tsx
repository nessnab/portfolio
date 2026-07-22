import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group block"
    >
      {/* Image */}
      <div className="aspect-16/10 overflow-hidden rounded-2xl bg-white">
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      {/* Info */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <span className="text-xs font-medium text-muted">
              {project.number}
            </span>

            <h3 className="text-xl font-semibold tracking-tight">
              {project.title}
            </h3>
          </div>

          <p className="max-w-xl text-sm leading-6 text-muted">
            {project.shortTitle}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm font-medium">
          View case study
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </div>

      {/* Tech */}
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-border px-3 py-1 text-xs text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}