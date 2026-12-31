import { Process } from "@/components/Process";
import { ProcessInfographsSection } from "@/components/mgm/ProcessInfographs";
import { SEOHead } from "@/components/SEOHead";
import { Layout } from "@/components/Layout";

const ProcessPage = () => (
  <Layout>
    <SEOHead
      title="How We Build Business Systems in 5 Steps | My Growth Monster"
      description="How Growth Monster builds a growth system that runs without the owner: find the one constraint, focus on it, speed up the cycle and compound the results."
      canonical="/process"
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How We Build Growth Systems in 5 Steps",
          description:
            "How Growth Monster builds a growth system that runs without the owner: find the one constraint, focus on it, speed up the cycle and compound the results.",
          step: [
            "See why everything runs through the owner",
            "Find the single narrowest constraint",
            "Focus all effort on that one constraint",
            "Speed up the improvement cycle",
            "Compound the results cycle after cycle",
          ].map((name, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name,
          })),
        },
      ]}
    />
    <ProcessInfographsSection asPageHeading />
    <Process />
  </Layout>
);

export default ProcessPage;
