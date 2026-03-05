import type { ReactNode } from "react";

type PageSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
};

export function PageSection({
  eyebrow,
  title,
  description,
  children,
  className,
}: PageSectionProps) {
  return (
    <section
      className={`mx-auto max-w-6xl px-6 py-12 md:py-16 ${className ?? ""}`}
    >
      <div className="max-w-2xl space-y-3">
        {eyebrow ? (
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-serif text-2xl tracking-tight text-zinc-900 md:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {children ? <div className="mt-8">{children}</div> : null}
    </section>
  );
}

