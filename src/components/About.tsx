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
              I’m Ness, a backend-focused developer interested in the intersection of technology and business—how software can simplify processes, organize information, and help people work more effectively.
            </p>
            <p>
              With a background in Management and experience building digital products, I approach development from both sides: understanding what a product needs to achieve and figuring out how to build the systems behind it.
            </p>
            <p>
              I've worked on projects ranging from habit tracking and team workflow management to operational tools for small businesses. Through these projects, I've built experience with backend systems, APIs, databases, and full-stack applications using technologies such as TypeScript, Node.js, PostgreSQL, MongoDB, Prisma, Supabase and React.
            </p>
            <p>
              I enjoy taking an idea or a messy process and turning it into something structured, functional, and easy to use.
            </p>
            
            <p>
              I'm currently looking for opportunities where I can contribute to building products that solve meaningful problems while continuing to grow as a backend-focused developer.
            </p>


          </div>
        </div>
      </div>
    </section>
  );
}