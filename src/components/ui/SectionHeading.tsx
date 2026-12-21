import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  id,
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
          <span className="h-1.5 w-1.5 rounded-full bg-harvest-yellow ring-2 ring-harvest-yellow/40" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 id={id} className="text-3xl sm:text-4xl">
        {title}
      </h2>
      {description && <p className="text-base text-text-muted sm:text-lg">{description}</p>}
    </div>
  );
}
