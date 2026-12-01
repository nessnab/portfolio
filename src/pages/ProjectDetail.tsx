import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-7xl items-center px-6 sm:px-8 lg:px-12">
        <div>
          <h1 className="text-4xl font-semibold">
            Project not found.
          </h1>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      {/* Hero */}
      <section>
        {/* <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 sm:py-28 lg:px-12"> */}
        <div className="mx-auto w-full max-w-7xl px-6 pt-8 pb-20 sm:px-8 sm:pt-12 sm:pb-28 lg:px-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to work
          </Link>

          <div className="mt-10 grid gap-12 md:grid-cols-[1fr_300px] md:items-end">
            <div>
              <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-muted">
                {project.number} / {project.role}
              </p>

              <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-6xl lg:text-8xl">
                {project.title}
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">
                {project.description}
              </p>
            </div>

            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted">
                Built with
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border px-3 py-1.5 text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Image */}
      <section className="px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-white">
          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
            className="h-auto w-full object-cover"
          />
        </div>
      </section>

      {/* Overview */}
      <section>
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-24 sm:px-8 sm:py-32 md:grid-cols-[1fr_2fr] lg:px-12">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Overview
          </p>

          <p className="max-w-3xl text-2xl font-medium leading-relaxed tracking-tight sm:text-3xl">
            {project.overview}
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-24 sm:px-8 sm:py-32 md:grid-cols-2 lg:px-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
              Key features
            </p>
          </div>

          <div className="space-y-5">
            {project.features.map((feature, index) => (
              <div
                key={feature}
                className="flex items-center gap-5 border-b border-border pb-5"
              >
                <span className="text-sm text-muted">
                  0{index + 1}
                </span>

                <span className="text-lg font-medium">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge + Solution */}
      <section>
        <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 py-24 sm:px-8 sm:py-32 md:grid-cols-2 lg:px-12">
          <div>
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-muted">
              The challenge
            </p>

            <div className="space-y-5 text-lg leading-8">
              {project.challenge.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-muted">
              The solution
            </p>

            <div className="space-y-5 text-lg leading-8">
              {project.solution.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* What I Learned */}
      <section className="border-t border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-24 sm:px-8 sm:py-32 md:grid-cols-[1fr_2fr] lg:px-12">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            What I learned
          </p>

          <div className="max-w-3xl space-y-6">
            {project.whatILearned.map((paragraph, index) => (
              <p
                key={index}
                className="text-lg leading-8"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Links */}
      {(project.live || project.github) && (
        <section className="border-t border-border">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap gap-6 px-6 py-16 sm:px-8 lg:px-12">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                View live project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
              >
                View source
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </section>
      )}
    </main>
  );
}