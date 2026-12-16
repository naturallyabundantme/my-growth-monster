import { Process } from "@/components/Process";
import { SEOHead } from "@/components/SEOHead";
import { Layout } from "@/components/Layout";

const ProcessPage = () => (
  <Layout>
    <SEOHead
      title="Our Step-by-Step Growth Implementation | Growth Monster"
      description="We follow a rigorous methodology to ensure every component of your growth system is built effectively — from foundation and strategy through to launch, optimisation and scaling."
      canonical="/process"
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Our Step-by-Step Growth Implementation",
          description:
            "We follow a rigorous methodology to ensure every component of your growth system is built effectively.",
        },
      ]}
    />
    <Process />
  </Layout>
);

export default ProcessPage;
