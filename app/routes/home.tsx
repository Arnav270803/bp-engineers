import type { Route } from "./+types/home";
import { CustomSection } from "~/components/home/CustomSection";
import { EquipmentSection } from "~/components/home/EquipmentSection";
import { HomeHero } from "~/components/home/HomeHero";
import { IndustriesSection } from "~/components/home/IndustriesSection";
import { IntroSection } from "~/components/home/IntroSection";
import { KnowledgeSection } from "~/components/home/KnowledgeSection";
import { PeopleSection, ProcessSection } from "~/components/home/PeopleSection";
import { ClosingCta } from "~/components/site/ClosingCta";
import { homeMeta } from "~/content/home";
import { organizationData, pageMeta, websiteData } from "~/lib/seo";

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: homeMeta.title,
    description: homeMeta.description,
    path: "/",
    structuredData: [organizationData(), websiteData()],
  });

export default function Home() {
  return (
    <>
      <HomeHero />
      <IntroSection />
      <EquipmentSection />
      <PeopleSection />
      <ProcessSection />
      <CustomSection />
      <IndustriesSection />
      <KnowledgeSection />
      <ClosingCta />
    </>
  );
}
