import type { Metadata } from "next";

import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import MissionVision from "@/components/about/MissionVision";
import CoreValues from "@/components/about/CoreValues";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import OurProcess from "@/components/about/OurProcess";
import AboutCTA from "@/components/about/AboutCTA";

export const metadata: Metadata = {
  title: "About Vrinda AI Labs",
  description:
    "Learn about Vrinda AI Labs, our mission, vision, values, and approach to building practical AI, intelligent automation, enterprise software, and digital solutions.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      <OurStory />

      <MissionVision />

      <CoreValues />

      <WhyChooseUs />

      <OurProcess />

      <AboutCTA />
    </>
  );
}