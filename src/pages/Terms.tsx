import { SEOHead } from "@/components/SEOHead";
import { Layout } from "@/components/Layout";

export const Terms = () => (
  <Layout>
    <div className="w-full bg-background selection:bg-primary/20">
      <SEOHead
        title="Terms of Service | My Growth Monster"
        description="The terms that apply to the My Growth Monster website, free growth audit, growth plan request and the managed click-to-close growth system."
        canonical="/terms"
      />
      <article className="container mx-auto max-w-3xl px-4 py-16 md:py-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
          Legal
        </p>
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-foreground font-display md:text-5xl">
          Terms of Service
        </h1>
        <p className="mb-10 text-sm text-muted-foreground">
          Last updated 17 December 2026
        </p>

        <div className="space-y-8 text-base leading-relaxed text-muted-foreground">
          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              Using this site
            </h2>
            <p>
              By using mygrowthmonster.com you agree to these terms. If you do
              not agree, please do not use the site. We may update these terms;
              the version published here applies from the date shown above.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              Free resources and the growth audit
            </h2>
            <p>
              The online growth audit, growth plan request, guides and templates
              are provided free of charge for your own business use. They are
              general information only — not financial, legal or accounting
              advice — and they are not a promise of any particular result.
              Results depend on your market, offer, budget and how consistently
              the plan is executed.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              The managed system
            </h2>
            <p>
              The scope, fees, payment schedule, deliverables and add-ons for
              the Core Click-to-Close Managed System are set out in a separate
              written agreement signed by you and us. Where these terms and that
              agreement conflict, the signed agreement prevails. Nothing on this
              website is an offer capable of acceptance on its own.
            </p>
            <p className="mt-3">
              The prices shown on this site — A$2,997/mo for the first three
              install months, A$1,997/mo from month 4 on a 12-month growth
              management commitment, then A$1,997/mo month to month with 30
              days' notice to cancel, plus the optional add-ons — are indicative
              and confirmed in that agreement. The first three months carry no
              lock-in. If you choose to run the system fully yourselves, we
              train your team and hand it over.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              Your responsibilities
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Give us accurate information and timely access to your accounts.
              </li>
              <li>Make decisions and approvals within agreed timeframes.</li>
              <li>
                Fund advertising spend and software subscriptions directly.
              </li>
              <li>
                Keep your team available for the training and 1-1 sessions.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              Ownership
            </h2>
            <p>
              Everything we build for you — ad accounts, pipelines, automations,
              data, SOPs and training material — lives in your accounts and
              belongs to you. We retain ownership of our own frameworks,
              templates, internal tooling and know-how, and may reuse them for
              other clients.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              Liability
            </h2>
            <p>
              To the extent permitted by law, our liability arising from your
              use of this site or the free resources is limited to the amount
              you paid us for them, which is nil. Nothing in these terms
              excludes rights you have under the Australian Consumer Law that
              cannot be excluded.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">
              Governing law
            </h2>
            <p>
              These terms are governed by the laws of Queensland, Australia, and
              the courts of Queensland have non-exclusive jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-foreground">Contact</h2>
            <p>
              Questions about these terms:{" "}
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

export default Terms;
