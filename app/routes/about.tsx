import type { Route } from "./+types/about";
import { CapabilitiesSection } from "~/components/about/CapabilitiesSection";
import { JourneySection } from "~/components/about/JourneySection";
import { ProfileSection } from "~/components/about/ProfileSection";
import { StorySection } from "~/components/about/StorySection";
import { ValuesSection } from "~/components/about/ValuesSection";
import { ClosingCta } from "~/components/site/ClosingCta";
import { PageHero } from "~/components/site/PageHero";
import { aboutHero, aboutMeta } from "~/content/about";
import { organizationData, pageMeta } from "~/lib/seo";

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: aboutMeta.title,
    description: aboutMeta.description,
    path: "/about",
    structuredData: [organizationData()],
  });

export default function About() {
  return (
    <>
      <PageHero {...aboutHero} />
      <StorySection />
      <JourneySection />
      <ProfileSection />
      <CapabilitiesSection />
      <ValuesSection />
      <ClosingCta />
    </>
  );
}
