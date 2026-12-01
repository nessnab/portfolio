export default function Hero() {
  return (
    <section className="flex min-h-[calc(100vh-88px)] items-center">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="max-w-4xl">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Backend-focused software engineer
          </p>
          <h2 className="mb-6 text-2xl font-semibold tracking-wider">
            Hi, I'm Ness
          </h2>
          <h1 className="max-w-2xl text-3xl font-semibold leading-[0.95] tracking-[tighter] sm:text-5xl md:text-5xl lg:text-6xl">
            I turn business problems into practical digital products.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-muted sm:text-lg">
            I build web applications and backend systems that help businesses manage operations, organize information, and solve everyday problems. My work focuses on APIs, databases, and full-stack applications built around real user needs.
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
            <a
              href="/CV_InesNabilla.pdf" download="CV_InesNabilla.pdf"
              className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Download CV ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}