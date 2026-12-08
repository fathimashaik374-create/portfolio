import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData } from "@/data/portfolio";
import { Award, ExternalLink, PlusCircle } from "lucide-react";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-y border-pink-100/70 bg-gradient-to-b from-pink-50/35 via-white to-pink-50/30 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & continuous learning"
          description="Completed certification alongside dedicated placeholders for upcoming data analytics credentials."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {portfolioData.certifications.map((cert, index) => {
            const isPlaceholder = Boolean(cert.isPlaceholder);
            return (
              <MotionReveal key={cert.id} delay={0.07 * index}>
                <article
                  className={`flex h-full flex-col rounded-2xl p-6 ${
                    isPlaceholder
                      ? "border border-dashed border-pink-300/90 bg-white/75 transition hover:border-pink-400 hover:bg-pink-50/40"
                      : "glass-card glass-card-hover"
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-700">
                      {isPlaceholder ? (
                        <PlusCircle className="h-3.5 w-3.5 text-pink-500" />
                      ) : (
                        <Award className="h-3.5 w-3.5 text-pink-500" />
                      )}
                      {cert.category}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-pink-700">
                    {cert.issuer}
                  </p>

                  {cert.note ? (
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {cert.note}
                    </p>
                  ) : null}

                  {cert.credentialUrl ? (
                    <div className="mt-5 pt-2">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-pink-600 transition hover:text-pink-700"
                      >
                        View Credential
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ) : null}
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
