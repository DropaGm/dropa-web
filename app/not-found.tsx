import type { Metadata } from "next";
import { ArrowRight, MapPinOff } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui";

// Root not-found is sent with every route, so it uses only Server Components (see Next.js docs).
export const metadata: Metadata = {
  title: "Page not found | Dropa",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          icon={MapPinOff}
          eyebrow="404 · Page not found"
          title="This page took a wrong turn."
          intro="The page you're looking for doesn't exist or has moved. Let's get you back on the road."
          size="md"
          actions={
            <>
              <ButtonLink href="/" variant="light">
                Back to home <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/#faq" variant="ghostLight">
                Read the FAQ
              </ButtonLink>
            </>
          }
        />
      </main>
      <SiteFooter />
    </>
  );
}
