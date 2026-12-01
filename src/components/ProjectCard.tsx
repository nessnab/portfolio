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
    <article className="group">
      {/* Project Image */}
      <Link
        to={`/projects/${project.slug}`}
        className="block aspect-4/3 overflow-hidden rounded-xl bg-white"
      >
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      {/* Project Info */}
      <div className="mt-6">
        {/* Number + Title */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-medium text-muted">
              {project.number}
            </span>

            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="mt-3 text-sm leading-6 text-muted">
          {project.description}
        </p>

        {/* Tech */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-6 flex items-center gap-5">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            Case study
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              Live project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              View Source
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}