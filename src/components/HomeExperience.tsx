import Hero from "@/components/home/Hero";
import VelocityMarquee from "@/components/home/VelocityMarquee";
import Manifesto from "@/components/home/Manifesto";
import BuildSequence from "@/components/home/build/BuildSequence";
import Capabilities from "@/components/home/Capabilities";
import WorkRail from "@/components/home/WorkRail";
import Process from "@/components/home/Process";
import FaqSection from "@/components/sections/FaqSection";
import ClosingCta from "@/components/home/ClosingCta";
import { pageFaqs } from "@/lib/content";

/**
 * The homepage as one scroll story:
 * hero → proof → who we are → how we build (pinned) → capabilities →
 * selected work (horizontal) → process → FAQ → contact.
 */
export default function HomeExperience() {
  return (
    <div className="studio-home">
      <Hero />
      <VelocityMarquee />
      <Manifesto />
      <BuildSequence />
      <Capabilities />
      <WorkRail />
      <Process />
      <FaqSection
        index="06"
        eyebrow="FAQ"
        subtitle="Direct answers"
        heading="Common"
        accent="questions."
        items={pageFaqs.home}
      />
      <ClosingCta index="07" />
    </div>
  );
}
