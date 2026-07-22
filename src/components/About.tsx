export default function About() {
  return (
    <section
      id="about"
      className="border-t border-border"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-24 sm:px-8 sm:py-32 md:grid-cols-2 lg:px-12">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            About
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
            I build practical web applications with a focus on
            backend systems, APIs, and clean user experiences.
          </h2>

          <div className="mt-8 space-y-5 text-base leading-7 text-muted">
            <p>
              I'm Ness, a developer who enjoys turning ideas into
              useful, working products.
            </p>

            <p>
              From internal tools to customer-facing applications,
              I care about building software that is practical,
              reliable, and easy to use.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}