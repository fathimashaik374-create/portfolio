import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";
import { CheckCircle2, Sparkles } from "lucide-react";

export function AboutSection() {
  const { about, personal } = portfolioData;

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Turning raw datasets into clear, actionable insights"
          description={`MCA graduate (${personal.legalName}) focused on entry-level Data Analyst and Data Processing opportunities.`}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-slate-600">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 border-t border-pink-100 pt-6">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Sparkles className="h-3.5 w-3.5 text-pink-500" />
                  Core Soft Skills
                </div>
                <div className="flex flex-wrap gap-2">
                  {about.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-pink-200/80 bg-pink-50/80 px-3.5 py-1.5 text-xs font-semibold text-pink-800"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-pink-500" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </MotionReveal>

          <div className="grid gap-4 lg:col-span-5">
            {about.focusPillars.map((pillar, index) => (
              <MotionReveal key={pillar.title} delay={0.08 * (index + 1)}>
                <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 font-mono text-xs font-bold text-white shadow-sm">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
