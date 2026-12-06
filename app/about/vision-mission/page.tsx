import type { Metadata } from "next";
import { AboutPage, VisionMissionCard } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({ title: "Vision & Mission", description: aboutContent.visionMission.description, alternates: { canonical: "/about/vision-mission" } });

export default function VisionMissionPage() {
  return (
    <AboutPage
      title={aboutContent.visionMission.title}
      description={aboutContent.visionMission.description}
      referenceStyle
    >
      <div className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
        <VisionMissionCard
          number="01"
          title="Our Vision"
          text={aboutContent.visionMission.vision}
        />
        <VisionMissionCard
          number="02"
          title="Our Mission"
          text={aboutContent.visionMission.mission}
        />
      </div>

      <section className="mt-8 border-t border-[#e0e8e1] pt-8 sm:mt-10 sm:pt-10">
        <h2 className="font-serif text-[26px] leading-tight font-medium tracking-[-0.035em] text-[#171b27] sm:text-[32px]">
          Core Values
        </h2>
        <p className="mt-6 text-[16px] leading-[1.8] font-semibold text-[#0f3523] sm:text-lg">
          {aboutContent.visionMission.values.join(" · ")}
        </p>
      </section>
    </AboutPage>
  );
}
