import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";
import { Calendar, GraduationCap, MapPin } from "lucide-react";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-y border-pink-100/70 bg-gradient-to-b from-pink-50/35 via-white to-pink-50/30 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          description="Postgraduate foundation in computer applications, database systems, and analytical problem-solving."
        />

        <div className="space-y-5">
          {portfolioData.education.map((edu, index) => (
            <MotionReveal key={edu.id} delay={0.05 * index}>
              <article className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-sm">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="inline-flex items-center rounded-full border border-pink-200 bg-pink-50 px-3 py-0.5 text-xs font-semibold text-pink-700">
                        Graduation {edu.graduationYear}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-600 sm:text-base">
                        <MapPin className="h-4 w-4 text-pink-500" />
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-pink-100 bg-pink-50/70 px-3.5 py-2 font-mono text-xs font-semibold text-pink-800">
                    <Calendar className="h-3.5 w-3.5 text-pink-600" />
                    {edu.period}
                  </div>
                </div>

                <div className="mt-6 border-t border-pink-100 pt-5">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Key Focus Areas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-lg border border-pink-100 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
