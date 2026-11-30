import type { ComponentType, ReactNode, SVGProps } from "react";
import { Container, GlowBackdrop } from "@/components/ui";

/**
 * The purple page hero shared by every page: eyebrow pill, headline, intro,
 * actions, an optional row under the actions, and an optional visual on the
 * right. Pages differ only in what they pass in.
 */
export function PageHero({
  eyebrow,
  icon: Icon,
  title,
  intro,
  actions,
  below,
  visual,
  size = "lg",
}: {
  eyebrow: ReactNode;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: ReactNode;
  intro: ReactNode;
  actions: ReactNode;
  /** Optional content under the actions, e.g. key benefits. */
  below?: ReactNode;
  /** Optional right-hand visual. Without it the copy spans a single, narrower column. */
  visual?: ReactNode;
  /** "lg" for the homepage headline, "md" for longer page titles. */
  size?: "lg" | "md";
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-deep via-primary to-primary text-white">
      <GlowBackdrop />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <Container
        className={`relative grid items-center gap-10 py-16 sm:py-20 lg:py-24 ${
          visual ? "lg:grid-cols-[1.1fr_1fr] lg:gap-16" : ""
        }`}
      >
        <div className={`animate-rise ${visual ? "" : "max-w-3xl"}`}>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/20">
            <Icon className="size-4 text-primary-soft" aria-hidden />
            {eyebrow}
          </p>
          <h1
            className={`mt-6 font-extrabold leading-[1.05] tracking-tight text-balance ${
              size === "lg" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-4xl sm:text-5xl lg:text-[3.5rem]"
            }`}
          >
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-primary-soft">{intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>
          {below}
        </div>
        {visual}
      </Container>
    </section>
  );
}
