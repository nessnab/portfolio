import { Mail, Heart, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Contact */}
        <div className="grid gap-10 py-16 sm:py-20 md:grid-cols-2 md:items-start">
          {/* CTA */}
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Have a project in mind?
            </h2>

            <p className="mt-4 text-lg text-muted">
              Let's build something useful.
            </p>
          </div>

          {/* Contact Links */}
          <div className="flex flex-col gap-4 md:justify-self-end">
            <a
              href="https://linkedin.com/in/your-linkedin"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-sm transition-colors hover:text-accent"
            >
              <FaLinkedin className="h-4 w-4" />
              linkedin.com/in/nessnab
            </a>

            <a
              href="https://github.com/nessnab"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-sm transition-colors hover:text-accent"
            >
              <FaGithub className="h-4 w-4" />
                github.com/nessnab
            </a>
            <a
              href="mailto:your@email.com"
              target="_blank"
              className="flex items-center gap-4 text-sm transition-colors hover:text-accent"
              >
              <Mail
                className="h-4 w-4"
                />
              nessnab.dev@gmail.com
            </a>
            <a
              href="https://instagram.com/nessnab"
              target="_blank"
              className="flex items-center gap-4 text-sm transition-colors hover:text-accent"
            >
              <FaInstagram
                className="h-4 w-4"
              />
              instagram.com/nessnab
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 border-t border-border py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ness. All rights reserved.</p>

              <button
                type="button"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  })
                }
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                Back to top
                <ArrowUp className="h-4 w-4" />
              </button>

          <p className="flex items-center gap-2">
            Built with React & Tailwind CSS
            <Heart className="h-3.5 w-3.5" />
          </p>
        </div>
      </div>
    </footer>
  );
}