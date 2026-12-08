import { portfolioData } from "@/data/portfolio";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-pink-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 font-display text-sm font-bold text-white">
                {portfolioData.personal.initials}
              </span>
              <div>
                <p className="font-display text-base font-bold text-slate-900">
                  {portfolioData.personal.displayName}
                </p>
                <p className="text-xs font-medium text-pink-700">
                  {portfolioData.personal.headline}
                </p>
              </div>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500">
              MCA 2026 Graduate focused on Python, SQL, Data Cleaning, and
              building reliable analytics foundations.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center"
          >
            {portfolioData.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-medium text-slate-600 transition hover:text-pink-600"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:justify-end">
            <a
              href={portfolioData.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-100 bg-pink-50/60 text-slate-700 transition hover:-translate-y-0.5 hover:border-pink-300 hover:text-pink-600"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-100 bg-pink-50/60 text-slate-700 transition hover:-translate-y-0.5 hover:border-pink-300 hover:text-pink-600"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${portfolioData.contact.email}`}
              aria-label="Send Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-100 bg-pink-50/60 text-slate-700 transition hover:-translate-y-0.5 hover:border-pink-300 hover:text-pink-600"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-pink-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {currentYear} {portfolioData.personal.displayName} (
            {portfolioData.personal.legalName}). All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
