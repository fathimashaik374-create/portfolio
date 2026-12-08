import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";
import { ArrowUpRight, FolderGit2, Github, PlusCircle, Sparkles } from "lucide-react";

export function ProjectsSection() {
  const featuredProjects = portfolioData.projects.filter((p) => !p.isPlaceholder);
  const placeholderProjects = portfolioData.projects.filter(
    (p) => p.isPlaceholder
  );

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Featured work & upcoming case studies"
          description="Highlighting my MCA machine learning & data analysis project alongside dedicated slots for upcoming data analytics work."
        />

        <div className="space-y-6">
          {featuredProjects.map((project) => (
            <MotionReveal key={project.id}>
              <article className="glass-card glass-card-hover relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-pink-100/60 blur-3xl"
                />

                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-700">
                      <Sparkles className="h-3.5 w-3.5 text-pink-500" />
                      {project.statusLabel}
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-slate-600">
                      {project.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {project.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-pink-200/80 bg-white px-3 py-1 font-mono text-xs font-medium text-pink-800 shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.githubUrl ? (
                    <div className="flex shrink-0 flex-col gap-3 lg:items-end">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-pink-500/20 transition hover:-translate-y-0.5 hover:from-pink-700 hover:to-rose-600"
                      >
                        <Github className="h-4 w-4" />
                        View on GitHub
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  ) : null}
                </div>
              </article>
            </MotionReveal>
          ))}

          {placeholderProjects.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {placeholderProjects.map((project, index) => (
                <MotionReveal key={project.id} delay={0.08 * (index + 1)}>
                  <article className="flex h-full flex-col rounded-2xl border border-dashed border-pink-300/90 bg-pink-50/30 p-6 transition hover:border-pink-400 hover:bg-pink-50/50">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white px-3 py-1 text-xs font-semibold text-pink-700">
                        <PlusCircle className="h-3.5 w-3.5 text-pink-500" />
                        {project.statusLabel}
                      </span>
                      <FolderGit2 className="h-5 w-5 text-pink-400" />
                    </div>

                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-pink-200/70 bg-white/85 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
