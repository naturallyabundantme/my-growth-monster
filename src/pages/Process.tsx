import { Process } from "@/components/Process";
import { ProcessInfographsSection } from "@/components/mgm/ProcessInfographs";
import { SEOHead } from "@/components/SEOHead";
import { Layout } from "@/components/Layout";

const ProcessPage = () => (
  <Layout>
    <SEOHead
      title="Our Process in 5 Infographics — Self-Improving Systems | Growth Monster"
      description="The architecture of a self-improving growth system in 5 infographics: why everything runs through the owner, the law of constraints, strategic focus, the speed flywheel, and compounding cycles."
      canonical="/process"
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Our Process in 5 Infographics — Self-Improving Systems",
          description:
            "The architecture of a self-improving growth system in 5 infographics: why everything runs through the owner, the law of constraints, strategic focus, the speed flywheel, and compounding cycles.",
        },
      ]}
    />
    <ProcessInfographsSection />
    <Process />
  </Layout>
);

export default ProcessPage;
