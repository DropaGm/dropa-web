import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { CompanyStats, MissionVision } from "@/components/sections/about";
import { ButtonLink } from "@/components/ui";
import { marketConfig } from "@/config/market";
import { siteConfig } from "@/config/site";

const { country } = marketConfig;

export const metadata: Metadata = {
  title: `About ${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.mission,
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          icon={Sparkles}
          eyebrow={`About ${siteConfig.name}`}
          title={`A technology company built for ${country}.`}
          intro="Dropa brings customers, restaurants, and riders together on one platform — designed locally, for local needs."
          size="md"
          actions={
            <>
              <ButtonLink href="/#join" variant="light">
                Work with us <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/#apps" variant="ghostLight">
                Explore the apps
              </ButtonLink>
            </>
          }
        />
        <MissionVision />
        <CompanyStats />
      </main>
      <SiteFooter />
    </>
  );
}
