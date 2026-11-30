/**
 * Sections shared between the homepage and partner pages.
 * All colours come from the design tokens in app/globals.css.
 */
import Link from "next/link";
import { ArrowRight, Bike, ChevronDown, CircleCheck, Smartphone, UtensilsCrossed } from "lucide-react";
import { AndroidFrame, IPhoneFrame } from "@/components/device-frame";
import { CustomerScreen, RestaurantScreen, RiderScreen } from "@/components/app-screens";
import { Suspense } from "react";
import { InterestForm, InterestFormFromUrl } from "@/components/interest-form";
import { StoreBadges } from "@/components/store-badge";
import { Section, SectionHeading } from "@/components/ui";
import { dropaApps, type AppId, type DropaApp } from "@/config/apps";
import { appetiteBanner, faqs, promotions } from "@/config/site";

/* ------------------------------------------------------------------ */
/* App mockups                                                         */
/* ------------------------------------------------------------------ */

export const appScreens: Record<AppId, { Screen: () => React.JSX.Element; device: "ios" | "android" }> = {
  customer: { Screen: CustomerScreen, device: "ios" },
  rider: { Screen: RiderScreen, device: "android" },
  restaurantManager: { Screen: RestaurantScreen, device: "ios" },
};

export function AppDevice({ app, className = "relative w-52" }: { app: AppId; className?: string }) {
  const { Screen, device } = appScreens[app];
  const Frame = device === "ios" ? IPhoneFrame : AndroidFrame;
  return (
    <Frame className={className}>
      <Screen />
    </Frame>
  );
}

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="space-y-2">
      {features.map((f) => (
        <li key={f} className="flex items-start gap-2 text-sm text-ink">
          <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          {f}
        </li>
      ))}
    </ul>
  );
}

export function AppShowcase({ tone = "lavender" }: { tone?: "white" | "lavender" }) {
  return (
    <Section id="apps" tone={tone}>
      <SectionHeading
        eyebrow="Dropa apps"
        title="Three apps. One platform. Android and iOS."
        intro="A dedicated app for everyone in the delivery journey, on Android phones and iPhones."
        align="center"
      />
      <div className="mt-14 grid gap-8 lg:grid-cols-3">
        {dropaApps.map((app) => (
          <article key={app.id} id={`app-${app.id}`} className="flex scroll-mt-24 flex-col overflow-hidden rounded-card border border-line bg-white shadow-soft">
            <div className="relative flex justify-center overflow-hidden bg-gradient-to-b from-lavender to-white px-6 pt-10">
              <div aria-hidden className="absolute top-16 size-48 rounded-full bg-primary-light/30 blur-2xl" />
              <AppDevice app={app.id} className="relative -mb-24 w-52" />
            </div>
            <div className="relative z-10 flex flex-1 flex-col border-t border-line bg-white p-6">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">{app.audience}</p>
              <h3 className="mt-1 text-2xl font-extrabold text-ink">{app.name}</h3>
              <p className="mt-2 text-muted">{app.description}</p>
              <div className="mt-4 flex-1">
                <FeatureList features={app.features} />
              </div>
              <div className="mt-6">
                <StoreBadges app={app.id} appName={app.name} />
              </div>
            </div>
          </article>
        ))}
      </div>
      {/* <p className="mt-8 text-center text-sm text-muted">
        <Smartphone className="mr-1 inline size-4 align-[-3px]" aria-hidden />
        This website works on any Android phone, iPhone, tablet, or computer.
      </p> */}
    </Section>
  );
}

/** One app, large — used on partner pages. */
export function AppSpotlight({ app }: { app: DropaApp }) {
  return (
    <Section id="app">
      <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] bg-lavender p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:p-14">
        <div className="relative flex justify-center">
          <div aria-hidden className="absolute top-1/4 size-64 rounded-full bg-primary-light/30 blur-3xl" />
          <AppDevice app={app.id} className="relative w-56 sm:w-64" />
        </div>
        <div>
          <SectionHeading eyebrow={app.audience} title={app.name} intro={app.description} />
          <div className="mt-6">
            <FeatureList features={app.features} />
          </div>
          <p className="mt-8 text-sm font-semibold text-ink">Available for Android and iPhone</p>
          <div className="mt-3">
            <StoreBadges app={app.id} appName={app.name} />
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Promo banner — orange, for offers and appetite moments              */
/* ------------------------------------------------------------------ */

export function PromoBanner() {
  const promo = promotions[0] ?? appetiteBanner;
  return (
    <div className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent via-accent to-accent-dark text-ink shadow-lift">
          {/* Texture & warm glows */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-25 [background-image:radial-gradient(white_1.2px,transparent_1.2px)] [background-size:20px_20px] [mask-image:linear-gradient(to_right,transparent,black_60%)]"
          />
          <div aria-hidden className="absolute -top-24 -left-24 -z-10 size-72 rounded-full bg-white/20 blur-3xl" />
          <div aria-hidden className="absolute -right-10 -bottom-32 -z-10 size-96 rounded-full border-[36px] border-white/15" />

          <div className="grid md:grid-cols-[1.15fr_1fr] md:items-center">
            {/* Copy */}
            <div className="px-6 pt-10 pb-6 sm:px-12 sm:pt-14 md:py-16 lg:py-20">
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-accent-ink shadow-soft">
                <UtensilsCrossed className="size-3.5" aria-hidden />
                {promo.eyebrow}
              </p>
              <h2 className="mt-5 max-w-md text-4xl font-black leading-[1.05] tracking-tight text-balance sm:text-5xl">{promo.title}</h2>
              <p className="mt-4 max-w-md text-lg font-medium text-ink/80">{promo.body}</p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href={promo.cta.href}
                  className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-ink pr-2 pl-6 font-semibold whitespace-nowrap text-white shadow-lift transition-colors hover:bg-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {promo.cta.label}
                  <span className="flex size-9 items-center justify-center rounded-full bg-accent text-ink transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </Link>
                <p className="flex items-center gap-2 text-sm font-semibold text-ink/80">
                  <Smartphone className="size-4" aria-hidden />
                  Android and iPhone
                </p>
              </div>
            </div>

            {/* App preview, bleeding off the bottom edge */}
            <div aria-hidden className="relative h-72 sm:h-80 md:h-full md:min-h-[26rem]">
              <div className="absolute top-10 left-1/2 size-64 -translate-x-1/2 rounded-full bg-white/30 blur-3xl" />
              <IPhoneFrame className="absolute top-6 left-1/2 w-52 -translate-x-1/2 rotate-6 sm:w-56 md:top-12 lg:w-60">
                <CustomerScreen />
              </IPhoneFrame>
              <div className="absolute top-24 left-4 flex animate-float items-center gap-3 rounded-2xl bg-white p-3 shadow-lift sm:left-[8%] md:top-28 md:-left-2 lg:left-2">
                <span className="flex size-10 items-center justify-center rounded-xl bg-lavender text-primary">
                  <Bike className="size-5" />
                </span>
                <span className="text-sm">
                  <span className="block font-bold">On the way</span>
                  <span className="block text-muted">Track it live</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ — native <details>, no JavaScript                               */
/* ------------------------------------------------------------------ */

export function Faq({ tone = "white" }: { tone?: "white" | "lavender" }) {
  return (
    <Section id="faq" tone={tone}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading eyebrow="FAQ" title="Questions, answered." intro="Everything you need to know about ordering, delivery, and partnering with Dropa." />
        <div className="divide-y divide-line rounded-card border border-line bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
                {f.q}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lavender text-primary transition-transform group-open:rotate-180">
                  <ChevronDown className="size-4" aria-hidden />
                </span>
              </summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Partner conversion                                                  */
/* ------------------------------------------------------------------ */

export function JoinSection({
  eyebrow = "Get in touch",
  title = "Partner with Dropa, ride with us, or ask a question.",
  intro = "Choose an option, leave your details, and the Dropa team will call you back.",
  checklist,
  role,
  formTitle,
  submitLabel,
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  /** Shown in the form sidebar when `role` is fixed, e.g. partner requirements. */
  checklist?: { title: string; items: readonly string[] };
  role?: "restaurant" | "rider";
  formTitle?: string;
  submitLabel?: string;
}) {
  return (
    <Section id="join" tone="purple">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <SectionHeading onDark eyebrow={eyebrow} title={title} />
        <p className="text-lg text-primary-soft lg:pb-1">{intro}</p>
      </div>
      <div className="mt-10">
        {role ? (
          <InterestForm role={role} title={formTitle} submitLabel={submitLabel} checklist={checklist} />
        ) : (
          // Reads ?type= from the URL to pre-select an option; the fallback is the prerendered default form.
          <Suspense fallback={<InterestForm title={formTitle} submitLabel={submitLabel} />}>
            <InterestFormFromUrl title={formTitle} submitLabel={submitLabel} />
          </Suspense>
        )}
      </div>
    </Section>
  );
}
