import { MotionReveal } from "./MotionReveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <MotionReveal
      className={`mb-10 max-w-2xl ${isCenter ? "mx-auto text-center" : ""}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-pink-700 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      ) : null}
    </MotionReveal>
  );
}
