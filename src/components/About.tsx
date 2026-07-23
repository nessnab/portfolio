export default function About() {
  return (
    <section
      id="about"
      className="border-t border-border"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-18 sm:px-8 sm:py-24 md:grid-cols-2 lg:px-12">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            About
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
            I build practical web applications with a focus on
            backend systems, APIs, and clean user experiences.
          </h2>
        </div>

        <div>

          <div className="mt-4 space-y-5 text-base leading-7 text-muted">
            <p>
              I'm Ness, a developer who enjoys turning ideas into
              useful, working products.
            </p>

            <p>
              From internal tools to customer-facing applications,
              I care about building software that is practical,
              reliable, and easy to use.
            </p>
            <p>
              I've built projects ranging from habit tracking and team workflow tools to a point-of-sale dashboard for a real-world business. Through these projects, I've worked with Node.js, TypeScript, Express, PostgreSQL, MongoDB, Prisma, and React.
            </p>

            <p>

              I enjoy the process of figuring out why something doesn't work, tracing problems through a system, and gradually turning a messy problem into a clean solution.
            </p>

            <p>
              Currently, I'm looking for opportunities to grow as a backend developer and contribute to products where I can keep learning, building, and solving real problems.
            </p>


          </div>
        </div>
      </div>
    </section>
  );
}