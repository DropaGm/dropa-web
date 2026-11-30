/**
 * Homepage sections.
 *
 * Colour roles: purple = brand, navigation, buttons, icons.
 * Orange = food, appetite, offers (hero food card, promo banner).
 */
import Link from "next/link";
import {
  ArrowRight,
  Bike,
  CircleCheck,
  Flame,
  MapPin,
  ShoppingBag,
  Smartphone,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { AndroidFrame, IPhoneFrame } from "@/components/device-frame";
import { CustomerScreen, RiderScreen } from "@/components/app-screens";
import { PageHero } from "@/components/page-hero";
import { ButtonLink, IconTile, Section, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { formatCurrency } from "@/lib/format";

/* ------------------------------------------------------------------ */

export function Hero() {
  return (
    <PageHero
      icon={MapPin}
      eyebrow={siteConfig.tagline}
      title={siteConfig.hero.headlineParts.map((part) =>
        "highlight" in part ? (
          <span key={part.text} className="relative whitespace-nowrap text-accent">
            {part.text}
            <svg aria-hidden viewBox="0 0 120 12" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-2.5 w-full text-accent/70">
              <path d="M2 9 C 30 2, 70 2, 118 7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </span>
        ) : (
          <span key={part.text}>{part.text}</span>
        ),
      )}
      intro={siteConfig.hero.subheadline}
      actions={
        <>
          <ButtonLink href="#apps" variant="light">
            Get the app <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
          <ButtonLink href="#partners" variant="ghostLight">
            Partner with Dropa
          </ButtonLink>
        </>
      }
      visual={<HeroDevices />}
    />
  );
}

function HeroDevices() {
  return (
    <div className="relative mx-auto h-[460px] w-full max-w-md animate-rise [animation-delay:150ms] sm:h-[540px]">
      {/* Warm "plate" glow behind the phones — the food moment of the hero */}
      <div aria-hidden className="absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/35 blur-3xl" />
      <AndroidFrame className="absolute top-10 left-0 w-[46%] -rotate-6 sm:left-2">
        <RiderScreen />
      </AndroidFrame>
      <IPhoneFrame className="absolute top-0 right-0 w-[56%] rotate-3 sm:right-4">
        <CustomerScreen />
      </IPhoneFrame>

      <div className="absolute bottom-14 -left-1 flex animate-float items-center gap-3 rounded-2xl bg-white p-3 text-ink shadow-lift sm:left-0">
        <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-white">
          <Flame className="size-5" aria-hidden />
        </span>
        <div className="text-sm">
          <p className="font-bold">Chicken yassa</p>
          <p className="text-muted">{formatCurrency(350)} · 25 min</p>
        </div>
      </div>
      <div className="absolute right-0 bottom-2 flex animate-float items-center gap-3 rounded-2xl bg-white p-3 text-ink shadow-lift [animation-delay:-3s]">
        <span className="flex size-10 items-center justify-center rounded-xl bg-lavender text-primary">
          <Bike className="size-5" aria-hidden />
        </span>
        <div className="text-sm">
          <p className="font-bold">Rider on the way</p>
          <p className="text-muted">Arriving soon</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function HowItWorks() {
  const steps = [
    { icon: UtensilsCrossed, title: "Discover", body: "Browse local restaurants near you, with menus and prices in Dalasi." },
    { icon: ShoppingBag, title: "Order", body: "Choose your meal and place your order in a few taps." },
    { icon: Bike, title: "Delivered", body: "A Dropa rider brings your order to your door. Track it live as it arrives." },
  ];
  return (
    <Section id="how-it-works" tone="lavender">
      <SectionHeading eyebrow="How it works" title="Your favorite meals, in three simple steps." align="center" />
      <ol className="relative mt-12 grid gap-6 md:grid-cols-3">
        <div aria-hidden className="absolute top-12 right-[16%] left-[16%] hidden border-t-2 border-dashed border-primary/20 md:block" />
        {steps.map((s, i) => (
          <li key={s.title} className="relative rounded-card bg-white p-7 text-center shadow-soft">
            <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-lg font-black text-white ring-8 ring-lavender">
              {i + 1}
            </span>
            <s.icon className="mx-auto mt-6 size-7 text-primary" aria-hidden />
            <h3 className="mt-3 text-xl font-bold text-ink">{s.title}</h3>
            <p className="mt-2 text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ------------------------------------------------------------------ */

type Audience = {
  icon: typeof Bike;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  cta: string;
  href: string;
};

const audiences: Record<"customers" | "restaurants" | "riders", Audience> = {
  customers: {
    icon: Smartphone,
    eyebrow: "For customers",
    title: "Your favourite restaurants, a tap away.",
    body: "Order from the places you love and discover new favourites, with clear prices in Dalasi and live tracking to your door.",
    points: ["Restaurants near you", "Clear prices in Dalasi", "Live order tracking"],
    cta: "Get the app",
    href: "/#apps",
  },
  restaurants: {
    icon: Store,
    eyebrow: "For restaurants",
    title: "Grow your restaurant online.",
    body: "Reach more customers without running your own delivery fleet.",
    points: ["Customers across the country", "Delivery handled by Dropa riders", "Manage orders in one app"],
    cta: "Partner your restaurant",
    href: "/restaurants",
  },
  riders: {
    icon: Bike,
    eyebrow: "For delivery riders",
    title: "Earn on your own schedule.",
    body: "Deliver orders in your area whenever it suits you.",
    points: ["Flexible hours", "Deliveries near you", "Earnings tracked in the app"],
    cta: "Ride with Dropa",
    href: "/riders",
  },
};

function AudiencePoints({ points, onDark = false }: { points: string[]; onDark?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {points.map((p) => (
        <li key={p} className={`flex items-center gap-2.5 text-sm font-medium ${onDark ? "text-white" : "text-ink"}`}>
          <CircleCheck className={`size-4 shrink-0 ${onDark ? "text-primary-soft" : "text-primary"}`} aria-hidden />
          {p}
        </li>
      ))}
    </ul>
  );
}

/** Stretched link: makes the whole card clickable without nesting interactive elements. */
function CardCta({ href, label, onDark = false }: { href: string; label: string; onDark?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 font-semibold after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-none ${
        onDark ? "text-white" : "text-primary"
      }`}
    >
      {label}
      <span
        className={`flex size-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1 ${
          onDark ? "bg-white text-primary" : "bg-primary text-white"
        }`}
      >
        <ArrowRight className="size-4" aria-hidden />
      </span>
    </Link>
  );
}

function SecondaryAudienceCard({ a }: { a: Audience }) {
  return (
    <article className="group relative flex flex-col rounded-card bg-white p-7 ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift hover:ring-primary/30 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-primary sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <IconTile icon={a.icon} />
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{a.eyebrow}</p>
      </div>
      <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-ink">{a.title}</h3>
      <p className="mt-2 text-muted">{a.body}</p>
      <div className="mt-6 mb-7">
        <AudiencePoints points={a.points} />
      </div>
      <div className="mt-auto border-t border-line pt-5">
        <div className="mt-1">
          <CardCta href={a.href} label={a.cta} />
        </div>
      </div>
    </article>
  );
}

export function Partners() {
  const { customers, restaurants, riders } = audiences;
  return (
    <Section id="partners">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <SectionHeading eyebrow="One platform" title="Connecting customers, local businesses, and delivery partners." />
        <p className="text-lg text-muted lg:pb-1">
          Three experiences, one network. Every order on Dropa brings a customer, a restaurant, and a rider together.
        </p>
      </div>

      <div className="mt-12 grid gap-6">
        {/* Primary audience — customers, full width */}
        <article className="group relative isolate overflow-hidden rounded-card bg-gradient-to-br from-primary-deep via-primary to-primary p-7 text-white shadow-lift transition-transform duration-300 hover:-translate-y-0.5 has-[a:focus-visible]:ring-4 has-[a:focus-visible]:ring-primary-soft sm:p-10 lg:p-12">
          {/* Decorative rings — the Dropa "network" */}
          <div aria-hidden className="absolute -top-24 -left-24 -z-10 size-80 rounded-full border-[40px] border-white/[0.05]" />
          <div aria-hidden className="absolute -right-16 -bottom-40 -z-10 size-[28rem] rounded-full border border-white/10" />
          <div aria-hidden className="absolute -right-32 -bottom-56 -z-10 size-[38rem] rounded-full border border-white/[0.06]" />

          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
            <div className="flex flex-col">
              <div className="flex items-center gap-4">
                <IconTile icon={customers.icon} tone="onDark" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-soft">{customers.eyebrow}</p>
              </div>
              <h3 className="mt-7 max-w-lg text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{customers.title}</h3>
              <p className="mt-3 max-w-lg text-lg text-primary-soft">{customers.body}</p>
              <div className="mt-8">
                <AudiencePoints points={customers.points} onDark />
              </div>
              <div className="mt-10">
                <CardCta href={customers.href} label={customers.cta} onDark />
              </div>
            </div>

            {/* Order journey — how one order connects all three audiences */}
            <div className="rounded-card bg-white/[0.08] p-6 ring-1 ring-white/15 backdrop-blur-sm sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-soft">Every order, one network</p>
              <ol className="relative mt-6 space-y-6">
                <span aria-hidden className="absolute top-5 bottom-5 left-5 border-l border-dashed border-white/35" />
                {[
                  { icon: ShoppingBag, label: "You order", body: "Pick a restaurant and your meal in the Dropa app." },
                  { icon: Store, label: "The restaurant prepares", body: "Your order goes straight to the kitchen." },
                  { icon: Bike, label: "A Dropa rider delivers", body: "Track your rider live until they reach your door." },
                ].map((step) => (
                  <li key={step.label} className="relative flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-soft">
                      <step.icon className="size-5" aria-hidden />
                    </span>
                    <span className="pt-1.5">
                      <span className="block font-bold">{step.label}</span>
                      <span className="mt-0.5 block text-sm text-primary-soft">{step.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </article>

        <div className="grid gap-6 md:grid-cols-2">
          <SecondaryAudienceCard a={restaurants} />
          <SecondaryAudienceCard a={riders} />
        </div>
      </div>
    </Section>
  );
}

