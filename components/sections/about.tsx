import { Eye, Target } from "lucide-react";
import { IconTile, Section, SectionHeading } from "@/components/ui";
import { marketConfig } from "@/config/market";
import { companyStats, siteConfig } from "@/config/site";

/** Mission and vision cards for the About page. */
export function MissionVision() {
  return (
    <Section>
      <SectionHeading eyebrow="What drives us" title="Our mission and vision." align="center" />
      <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
        <article className="rounded-card bg-white p-8 shadow-soft ring-1 ring-line sm:p-10">
          <IconTile icon={Target} />
          <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-ink">Our mission</h3>
          <p className="mt-3 text-lg text-muted">{siteConfig.mission}</p>
        </article>
        <article className="rounded-card bg-primary p-8 text-white shadow-lift sm:p-10">
          <IconTile icon={Eye} tone="onDark" />
          <h3 className="mt-6 text-2xl font-extrabold tracking-tight">Our vision</h3>
          <p className="mt-3 text-lg text-primary-soft">{siteConfig.vision}</p>
        </article>
      </div>
    </Section>
  );
}

/**
 * Verified company figures from `companyStats` in config/site.ts.
 * Renders nothing until at least one real value is filled in.
 */
export function CompanyStats() {
  const stats = companyStats.filter((s): s is { label: string; value: string } => Boolean(s.value));
  if (stats.length === 0) return null;
  return (
    <Section tone="purple">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading onDark eyebrow="Dropa at a glance" title={`Growing across ${marketConfig.country}.`} />
        <dl className="grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse rounded-card bg-white/10 p-6 ring-1 ring-white/15">
              <dt className="mt-2 text-sm text-primary-soft">{s.label}</dt>
              <dd className="text-5xl font-black tracking-tight">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
