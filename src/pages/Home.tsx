import SEOHead from "@/components/SEOHead";
import { SEO_HOME } from "@/lib/seo";
import { orgJsonLd, softwareJsonLd } from "@/lib/structured";
import SiteLayout from "@/site/SiteLayout";
import Hero from "@/home/Hero";
import Risks from "@/home/Risks";
import ActionTrust from "@/home/ActionTrust";
import ProblemSolution from "@/home/ProblemSolution";
import TwoWays from "@/home/TwoWays";
import { HomeFaq, WorksWith } from "@/home/Extras";
import { Compliance, Developers, Enterprise, Features, FinalCta, GridStyle, UseCases } from "@/home/Sections";

export default function Home() {
  return (
    <SiteLayout>
      <SEOHead seo={SEO_HOME} path="/" jsonLd={[orgJsonLd, softwareJsonLd]} />
      <GridStyle />
      <Hero />
      <WorksWith />
      <ProblemSolution />
      <ActionTrust />
      <TwoWays />
      <Risks />
      <UseCases />
      <Features />
      <Developers />
      <Compliance />
      <Enterprise />
      <HomeFaq />
      <FinalCta />
    </SiteLayout>
  );
}
