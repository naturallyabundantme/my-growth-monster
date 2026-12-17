import { SEOHead } from "@/components/SEOHead";
import { Layout } from "@/components/Layout";

export const Privacy = () => (
  <Layout>
    <div className="w-full bg-background selection:bg-primary/20">
      <SEOHead
        title="Privacy Policy | My Growth Monster"
        description="How Growth Monster collects, uses and protects your personal information, including analytics cookies, CRM records and your rights under Australian privacy law."
        canonical="/privacy"
      />
      <article className="container mx-auto max-w-3xl px-4 py-16 md:py-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
          Legal
        </p>
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-foreground font-display md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mb-10 text-sm text-muted-foreground">
          Last updated 17 December 2026
        </p>

        <div className="space-y-8 text-base leading-relaxed text-muted-foreground">
          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              Who we are
            </h2>
            <p>
              Growth Monster ("we", "us") is an Australian growth systems
              agency. We architect, build and staff in-house growth machines for
              trade and service businesses. This policy explains what personal
              information we collect through mygrowthmonster.com, why we collect
              it, and what you can do about it. We handle personal information
              in line with the Australian Privacy Principles under the Privacy
              Act 1988 (Cth).
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              What we collect
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">
                  Details you give us:
                </strong>{" "}
                name, email, phone, company, website and the answers you provide
                in our growth audit, growth plan request, booking form or
                resource opt-ins.
              </li>
              <li>
                <strong className="text-foreground">
                  Booking information:
                </strong>{" "}
                the time you select for a Growth Audit session and any notes you
                attach.
              </li>
              <li>
                <strong className="text-foreground">
                  Technical information:
                </strong>{" "}
                IP address, browser and device type, pages viewed and referring
                links, collected through our own tracking and, where you
                consent, third-party analytics.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              Cookies and analytics
            </h2>
            <p>
              Analytics and advertising tags (Google Analytics, Meta Pixel and
              Microsoft Clarity) are switched off until you accept them in the
              cookie banner. If you choose "Only essential", only the cookies
              needed to run the site and remember your choice are stored. You
              can change your choice at any time using the "Cookie settings"
              link in our footer.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              How we use your information
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                To deliver the audit result, growth plan or resource you asked
                for.
              </li>
              <li>To prepare for and run your Growth Audit session.</li>
              <li>
                To send follow-up emails about the program, only where you asked
                us to.
              </li>
              <li>To improve the site and measure which pages and ads work.</li>
              <li>
                To meet our legal, accounting and record-keeping obligations.
              </li>
            </ul>
            <p className="mt-3">We do not sell your personal information.</p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              Who we share it with
            </h2>
            <p>
              We use service providers to run our business — a CRM and booking
              platform, email delivery, hosting, and analytics providers where
              you have consented. They only receive what they need to perform
              their function. Some of these providers store data outside
              Australia, including in the United States.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              How long we keep it
            </h2>
            <p>
              We keep enquiry and client records for as long as we have an
              ongoing relationship and for seven years afterwards to meet tax
              and legal requirements. Analytics data is retained according to
              each provider's default retention period.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              Your rights
            </h2>
            <p>
              You can ask us for a copy of the personal information we hold
              about you, ask us to correct it, or ask us to delete it where we
              are not required to keep it. Email us and we will respond within
              30 days. If you are not satisfied with our response, you can
              complain to the Office of the Australian Information Commissioner
              (oaic.gov.au).
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">Contact</h2>
            <p>
              Privacy questions:{" "}
              <a
                href="mailto:hello@growthmonster.org"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                hello@growthmonster.org
              </a>
            </p>
          </section>
        </div>
      </article>
    </div>
  </Layout>
);

export default Privacy;
