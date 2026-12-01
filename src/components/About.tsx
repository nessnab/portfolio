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
            I build software that turns business problems into practical digital products.
          </h2>
        </div>

        <div>

          <div className="mt-4 space-y-5 text-base leading-7 text-muted">

            <p>
              I'm Ness, a backend-focused software developer interested in building practical applications that solve real-world problems.


            </p>
            <p>
              With a background in Management and hands-on experience developing web applications, I approach software development with an understanding of both business requirements and technical implementation. I've worked on projects ranging from operational tools for small businesses to team workflow and habit-tracking applications.
            </p>
            <p>
              My work primarily involves JavaScript, TypeScript, Node.js, Express, PostgreSQL, Prisma, and React. I'm currently looking for opportunities to contribute to real products, strengthen my engineering skills, and grow as a software developer.
            </p>
          
          </div>
        </div>
      </div>
    </section>
  );
}