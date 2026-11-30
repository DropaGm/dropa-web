import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero, HowItWorks, Partners } from "@/components/sections/home";
import { AppShowcase, Faq, JoinSection, PromoBanner } from "@/components/sections/shared";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <PromoBanner />
        <AppShowcase />
        <Partners />
        <Faq tone="lavender" />
        <JoinSection />
      </main>
      <SiteFooter />
    </>
  );
}
