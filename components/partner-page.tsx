import { ArrowRight, Bell, Bike, CalendarClock, CircleCheck, Headset, LayoutDashboard, MapPin, Navigation, Store, Users, Wallet } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AppDevice, AppSpotlight, Faq, JoinSection } from "@/components/sections/shared";
import { PageHero } from "@/components/page-hero";
import { ButtonLink, IconTile, Section, SectionHeading } from "@/components/ui";
import { dropaApps } from "@/config/apps";
import type { PartnerPageContent, PartnerRole } from "@/config/partners";
import { formatCurrency } from "@/lib/format";

const benefitIcons = {
  reach: Users,
  wallet: Wallet,
  dashboard: LayoutDashboard,
  support: Headset,
  schedule: CalendarClock,
  map: MapPin,
};

/* ------------------------------------------------------------------ */
/* Hero visual — the app plus live-looking UI cards, no imagery        */
/* ------------------------------------------------------------------ */

/** Illustrative app notifications for each partner type (example data, not real orders). */
function HeroCards({ role }: { role: PartnerRole }) {
  const primary =
    role === "restaurant"
      ? { icon: Bell, eyebrow: "New order · #1042", title: "2 × Chicken yassa", meta: formatCurrency(700), action: "Accept order" }
      : { icon: Navigation, eyebrow: "New delivery request", title: "Pickup 1.2 km away", meta: `Earn ${formatCurrency(120)}`, action: "Accept trip" };
  const secondary =
    role === "restaurant"
      ? { icon: Bike, title: "Rider assigned", body: "Arriving for pickup" }
      : { icon: CircleCheck, title: "You're online", body: "Requests near you" };

  return (
    <>
      {/* Main notification card */}
      <div className="absolute top-[8%] -left-3 z-10 w-56 animate-float rounded-2xl bg-white p-4 text-ink shadow-lift sm:-left-16 sm:w-64 lg:-left-24">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white">
            <primary.icon className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-muted">{primary.eyebrow}</p>
            <p className="truncate font-bold">{primary.title}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
          <span className="text-sm font-extrabold text-primary">{primary.meta}</span>
          <span className="rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-white">{primary.action}</span>
        </div>
      </div>

      {/* Status chip */}
      <div className="absolute -right-3 bottom-[10%] z-10 flex animate-float items-center gap-3 rounded-2xl bg-white p-3 pr-4 text-ink shadow-lift [animation-delay:-3s] sm:-right-14 lg:-right-16">
        <span className="flex size-10 items-center justify-center rounded-xl bg-lavender text-primary">
          <secondary.icon className="size-5" />
        </span>
        <span className="text-sm">
          <span className="block font-bold">{secondary.title}</span>
          <span className="block text-muted">{secondary.body}</span>
        </span>
      </div>
    </>
  );
}

function HeroVisual({ content }: { content: PartnerPageContent }) {
  return (
    <div aria-hidden className="relative mx-auto h-[500px] w-full max-w-sm animate-rise [animation-delay:150ms] sm:h-[560px]">
      {/* Concentric rings + glow behind the device */}
      <div className="absolute top-1/2 left-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <div className="absolute top-1/2 left-1/2 size-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
      <div className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-light/40 blur-3xl" />

      <AppDevice app={content.app} className="absolute top-1/2 left-1/2 w-60 -translate-x-1/2 -translate-y-1/2 sm:w-64" />
      <HeroCards role={content.role} />
    </div>
  );
}

/** Shared template for /restaurants and /riders, built from the homepage design system. */
export function PartnerPage({ content }: { content: PartnerPageContent }) {
  const app = dropaApps.find((a) => a.id === content.app)!;

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          icon={content.role === "restaurant" ? Store : Bike}
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
          size="md"
          actions={
            <>
              <ButtonLink href="#join" variant="light">
                {content.cta} <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="#app" variant="ghostLight">
                See the app
              </ButtonLink>
            </>
          }
          below={
            <ul className="mt-10 grid gap-3 border-t border-white/15 pt-8 sm:grid-cols-3">
              {content.benefits.slice(0, 3).map((b) => (
                <li key={b.title} className="flex items-center gap-2.5 text-sm font-semibold">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <CircleCheck className="size-4" aria-hidden />
                  </span>
                  {b.title}
                </li>
              ))}
            </ul>
          }
          visual={<HeroVisual content={content} />}
        />

        {/* Benefits */}
        <Section>
          <SectionHeading eyebrow="Why Dropa" title="Why partners choose Dropa." align="center" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.benefits.map((b) => (
              <div key={b.title} className="rounded-card bg-white p-6 shadow-soft ring-1 ring-line">
                <IconTile icon={benefitIcons[b.icon]} />
                <h3 className="mt-5 text-lg font-bold text-ink">{b.title}</h3>
                <p className="mt-2 text-muted">{b.body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Steps */}
        <Section tone="lavender">
          <SectionHeading eyebrow="Getting started" title="Up and running in three steps." align="center" />
          <ol className="relative mt-12 grid gap-6 md:grid-cols-3">
            <div aria-hidden className="absolute top-12 right-[16%] left-[16%] hidden border-t-2 border-dashed border-primary/20 md:block" />
            {content.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-card bg-white p-7 text-center shadow-soft">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-lg font-black text-white ring-8 ring-lavender">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <AppSpotlight app={app} />

        <JoinSection
          eyebrow="Get started"
          title={content.formTitle}
          intro="Leave your details and the Dropa team will call you to get you set up."
          checklist={{ title: "What you need", items: content.requirements }}
          role={content.role}
          submitLabel={content.cta}
        />

        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
