import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";
import { BookOpen, Briefcase, PlusCircle } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Learning"
          title="Practical learning & internship readiness"
          description="Hands-on academic analytics practice, with dedicated space to showcase upcoming internships and industry experience."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioData.experience.map((item, index) => {
            const isPlaceholder = Boolean(item.isPlaceholder);
            return (
              <MotionReveal key={item.id} delay={0.07 * index}>
                <article
                  className={`flex h-full flex-col rounded-2xl p-6 sm:p-7 ${
                    isPlaceholder
                      ? "border border-dashed border-pink-300/90 bg-pink-50/30 transition hover:border-pink-400 hover:bg-pink-50/50"
                      : "glass-card glass-card-hover"
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        isPlaceholder
                          ? "border border-pink-200 bg-white text-pink-700"
                          : "border border-pink-200 bg-pink-50 text-pink-700"
                      }`}
                    >
                      {isPlaceholder ? (
                        <PlusCircle className="h-3.5 w-3.5 text-pink-500" />
                      ) : (
                        <BookOpen className="h-3.5 w-3.5 text-pink-500" />
                      )}
                      {item.type}
                    </span>

                    <span className="font-mono text-xs font-medium text-slate-500">
                      {item.period}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-pink-100 bg-pink-50 text-pink-600">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-pink-700">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 pt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-pink-100 bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
