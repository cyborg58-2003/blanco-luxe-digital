import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section
      className="relative overflow-hidden pt-40 pb-24 lg:pt-52 lg:pb-32"
      style={{
        background:
          "radial-gradient(60% 80% at 70% 0%, color-mix(in oklab, var(--mint) 70%, transparent), transparent), linear-gradient(180deg, var(--cream), color-mix(in oklab, var(--mint) 25%, var(--cream)))",
      }}
    >
      <div className="pointer-events-none absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-gold/15"
            style={{
              width: `${5 + (i % 3) * 2}px`,
              height: `${5 + (i % 3) * 2}px`,
              top: `${(i * 41) % 100}%`,
              left: `${(i * 67) % 100}%`,
              animation: `float-soft ${9 + (i % 4)}s ease-in-out ${i * 0.4}s infinite`,
            }}
          />
        ))}
      </div>
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-gold/60" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h1 className="mt-8 font-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[1.02] tracking-tight max-w-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-8 max-w-xl text-lg text-ink-soft leading-relaxed font-light">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
