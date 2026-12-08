import SEOHead from "@/components/SEOHead";
import { SEO_HOME } from "@/lib/seo";
import { orgJsonLd, softwareJsonLd } from "@/lib/structured";
import SiteLayout from "@/site/SiteLayout";
import Hero from "@/home/Hero";
import Problem from "@/home/Problem";
import Solution from "@/home/Solution";
import ThreeSteps from "@/home/ThreeSteps";
import TwoWays from "@/home/TwoWays";
import { HomeFaq, WorksWith } from "@/home/Extras";
import { Compliance, Developers, Features, FinalCta, GridStyle, UseCases } from "@/home/Sections";

/** One story, top to bottom (founder 2026-12-08, from the research on product pages): what Aiveth
 *  is → the problem, with its numbers → the answer for each gap → how it works in three steps → the
 *  product → two ways to use it → who it's for → DPDP → developers → questions → start. */
export default function Home() {
  return (
    <SiteLayout>
      <SEOHead seo={SEO_HOME} path="/" jsonLd={[orgJsonLd, softwareJsonLd]} />
      <GridStyle />
      <Hero />
      <WorksWith />
      <Problem />
      <Solution />
      <ThreeSteps />
      <Features />
      <TwoWays />
      <UseCases />
      <Compliance />
      <Developers />
      <HomeFaq />
      <FinalCta />
    </SiteLayout>
  );
}
