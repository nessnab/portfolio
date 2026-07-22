export default function Hero() {
  return (
    <section className="flex min-h-[calc(100vh-88px)] items-center">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="max-w-4xl">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Backend-focused developer
          </p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[tighter] sm:text-6xl md:text-7xl lg:text-8xl">
            I build practical
            <br />
            web applications.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-muted sm:text-lg">
            I build practical web applications with a focus on
            backend systems, APIs, and clean user experiences.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#work"
              className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              View my work ↗
            </a>

            <a
              href="https://github.com/nessnab"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:text-accent"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/nessnab"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:text-accent"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-20 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted sm:mt-24">
          <span className="h-px w-8 bg-border" />
          Scroll to explore
        </div>
      </div>
    </section>
  );
}