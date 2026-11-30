import type { Metadata } from "next";
import { PartnerPage } from "@/components/partner-page";
import { partnerPages } from "@/config/partners";

const content = partnerPages.restaurant;

export const metadata: Metadata = {
  title: `${content.metaTitle} | Dropa`,
  description: content.metaDescription,
};

export default function Page() {
  return <PartnerPage content={content} />;
}
