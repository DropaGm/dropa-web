import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

type Tone = "white" | "lavender" | "purple";

const toneClass: Record<Tone, string> = {
  white: "bg-surface",
  lavender: "bg-lavender",
  purple: "relative overflow-hidden bg-gradient-to-br from-primary-deep via-primary to-primary text-white",
};

export function Section({
  id,
  tone = "white",
  children,
  className = "",
}: {
  id?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-16 py-16 sm:py-24 ${toneClass[tone]} ${className}`}>
      {tone === "purple" && <GlowBackdrop />}
      <Container className="relative">{children}</Container>
    </section>
  );
}

/** Soft radial glows used behind purple sections. Decorative only. */
export function GlowBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -top-32 -right-24 size-96 rounded-full bg-primary-light/40 blur-3xl" />
      <div className="absolute -bottom-40 -left-24 size-96 rounded-full bg-primary-deep/60 blur-3xl" />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  onDark = false,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  onDark?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className={`text-sm font-bold uppercase tracking-[0.14em] ${onDark ? "text-primary-soft" : "text-primary"}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl ${onDark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg text-pretty ${onDark ? "text-primary-soft" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

type ButtonVariant = "primary" | "accent" | "outline" | "light" | "ghostLight";

const buttonVariant: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white shadow-soft hover:bg-primary-deep",
  // Orange is reserved for food, offers and promotions — use only inside promo
  // banners and food highlights, never as the main CTA. Charcoal text keeps AA contrast.
  accent: "bg-accent text-ink shadow-soft hover:bg-accent-dark hover:text-white",
  outline: "border border-primary/25 bg-surface text-primary hover:border-primary hover:bg-lavender",
  light: "bg-white text-primary shadow-soft hover:bg-lavender",
  ghostLight: "border border-white/30 text-white hover:bg-white/10",
};

export const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light";

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${buttonBase} ${buttonVariant[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function buttonClass(variant: ButtonVariant = "primary") {
  return `${buttonBase} ${buttonVariant[variant]}`;
}

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** Rounded icon tile — the same treatment as icons in the Dropa apps. */
export function IconTile({ icon: Icon, tone = "primary" }: { icon: Icon; tone?: "primary" | "accent" | "onDark" }) {
  const cls = {
    primary: "bg-lavender text-primary",
    accent: "bg-accent-soft text-accent-ink",
    onDark: "bg-white/15 text-white",
  }[tone];
  return (
    <span className={`flex size-12 shrink-0 items-center justify-center rounded-tile ${cls}`}>
      <Icon className="size-6" strokeWidth={2} aria-hidden />
    </span>
  );
}
