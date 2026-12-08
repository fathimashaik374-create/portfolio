import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";
import { SkillCategoryId } from "@/types/portfolio";
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  LucideIcon,
  TableProperties,
  Wrench,
} from "lucide-react";

const skillIconMap: Record<SkillCategoryId, LucideIcon> = {
  programming: Code2,
  "data-analysis": TableProperties,
  visualization: BarChart3,
  "machine-learning": BrainCircuit,
  database: Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-pink-100/70 bg-gradient-to-b from-pink-50/40 via-white to-pink-50/30 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & technologies for data analytics"
          description="Practical skills across Python, SQL, data cleaning, exploratory visualization, and predictive modeling."
          align="center"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((category, index) => {
            const Icon = skillIconMap[category.id];
            return (
              <MotionReveal key={category.id} delay={0.05 * index}>
                <article className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6">
                  <div className="mb-4 flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-pink-200/80 bg-pink-50 text-pink-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-pink-100 bg-pink-50/65 px-3 py-1.5 font-mono text-xs font-medium text-slate-800 transition hover:border-pink-300 hover:bg-pink-100/70"
                      >
                        {item}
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
