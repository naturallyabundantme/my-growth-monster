import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import {
  LEAD_GEN_OFFER_URL,
  AUTOMATION_OFFER_URL,
  REAL_ESTATE_LEADS_URL,
  MANAGED_AGENTS_URL,
  MEMBERSHIP_URL,
  buildUtmUrl,
} from "@/lib/utm";

const PORTAL_URL = buildUtmUrl(
  "https://portal.mygrowthmonster.com/communities/groups/naturally-abundant-me/home?invite=6ae2c2d02d2fc13b87ac3dba",
  { campaign: "resources-portal", content: "nav-portal" },
);
const CHALLENGE_URL = buildUtmUrl("https://go.mygrowth.monster/challenge", {
  campaign: "resources-challenge",
  content: "footer-challenge",
});
const PLANETWILD_URL = buildUtmUrl("https://planetwild.com", {
  campaign: "footer-charity",
  content: "planetwild-logo",
});
const FACEBOOK_URL = buildUtmUrl("https://www.facebook.com/growthmonsterorg", {
  campaign: "footer-social",
  content: "facebook",
});
const INSTAGRAM_URL = buildUtmUrl(
  "https://www.instagram.com/growthmonsterorg",
  { campaign: "footer-social", content: "instagram" },
);
const LINKEDIN_URL = buildUtmUrl(
  "https://www.linkedin.com/company/growthmonsterorg",
  { campaign: "footer-social", content: "linkedin" },
);

export const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground pt-16 pb-24 md:py-16">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-xl tracking-tight text-white"
          >
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png"
              alt="Growth Monster"
              className="w-10 h-10 object-contain"
            />
            GROWTH<span className="text-primary">MONSTER</span>
          </Link>
          <p className="text-secondary-foreground/70 text-sm leading-relaxed">
            Your dedicated partner for profitable, scalable, data-driven growth
            using ethical automation and proven strategies.
          </p>
          <div className="pt-4 border-t border-border/20">
            <h4 className="text-sm font-semibold text-white mb-3">
              A Proud Supporter of PlanetWild.com
            </h4>
            <p className="text-xs text-secondary-foreground/70 mb-3">
              Join today with code{" "}
              <strong className="text-primary font-mono bg-background/50 px-1 py-0.5 rounded">
                MZ3JXK
              </strong>{" "}
              to plant more trees.
            </p>
            <a
              href={PLANETWILD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mb-3 bg-white p-2 rounded-lg hover:bg-white/90 transition-colors"
            >
              <img
                src="https://vibe.filesafe.space/1797406855886078559/attachments/44edf68a-7f0a-47c3-81d1-476f54485b84.png"
                alt="PlanetWild"
                className="h-10 object-contain"
              />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 text-white">Quick Links</h3>
          <ul className="space-y-3 text-sm text-secondary-foreground/70">
            <li>
              <a href="#about" className="hover:text-primary transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                className="hover:text-primary transition-colors"
              >
                Testimonials
              </a>
            </li>
            <li>
              <a
                href="/process"
                className="hover:text-primary transition-colors"
              >
                Our Process
              </a>
            </li>
            <li>
              <a
                href="/accelerator-optin"
                className="hover:text-primary transition-colors"
              >
                Accelerator
              </a>
            </li>
            <li>
              <a
                href="#how-we-help"
                className="hover:text-primary transition-colors"
              >
                Solutions
              </a>
            </li>
            <li>
              <a href="/saas" className="hover:text-primary transition-colors">
                Growth App
              </a>
            </li>
            <li>
              <a
                href={LEAD_GEN_OFFER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Lead Generation
              </a>
            </li>
            <li>
              <a
                href={AUTOMATION_OFFER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Growth System
              </a>
            </li>
            <li>
              <a
                href={MANAGED_AGENTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Managed Agents
              </a>
            </li>
            <li>
              <a
                href={REAL_ESTATE_LEADS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Real Estate Pay Per Deal
              </a>
            </li>
            <li>
              <a
                href={MEMBERSHIP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Growth Membership
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 text-white">Resources</h3>
          <ul className="space-y-3 text-sm text-secondary-foreground/70">
            <li>
              <a
                href="/diagnostic"
                className="hover:text-primary transition-colors"
              >
                Growth Diagnostic
              </a>
            </li>
            <li>
              <a
                href="/growth-audit"
                className="hover:text-primary transition-colors"
              >
                Growth Audit
              </a>
            </li>
            <li>
              <a
                href="/roadmap-optin"
                className="hover:text-primary transition-colors"
              >
                Growth Roadmap
              </a>
            </li>
            <li>
              <a
                href="/ad-audit-optin"
                className="hover:text-primary transition-colors"
              >
                Ad Performance Audit
              </a>
            </li>
            <li>
              <a
                href={CHALLENGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                5 Day Challenge
              </a>
            </li>
            <li>
              <a
                href={PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Personal Growth Portal
              </a>
            </li>
            <li>
              <a
                href="#roi-calculator"
                className="hover:text-primary transition-colors"
              >
                ROI Calculator
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 text-white">Contact Us</h3>
          <div className="space-y-4 text-sm text-secondary-foreground/70">
            <div className="flex gap-4 pt-1">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground/70 hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground/70 hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground/70 hover:text-primary transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-white/10 text-xs text-secondary-foreground/50 space-y-6">
        <p className="max-w-4xl mx-auto leading-relaxed text-center">
          All third-party trademarks (including logos and icons) referenced by
          Growth Monster remain the property of their respective owners. Unless
          specifically identified as such, Growth Monster's use of third-party
          trademarks does not indicate any relationship, sponsorship, or
          endorsement between Growth Monster and the owners of these trademarks.
          Any references by Growth Monster to third-party trademarks is to
          identify the corresponding third-party goods and/or services and shall
          be considered nominative fair use under the trademark law.{" "}
          <strong className="block mt-2 font-normal">
            *Growth Monster may receive affiliate commissions for products or
            services recommended on this page.*
          </strong>
        </p>
        <p className="max-w-4xl mx-auto leading-relaxed text-center italic">
          We acknowledge the Traditional Custodians of the lands we live on. We
          pay our respects to all Elders, past and present, of all Aboriginal
          and Torres Strait Islander nations.
        </p>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
            Made with <span className="text-red-500 text-lg">❤️</span>
            <span className="inline-flex gap-1.5 ml-1 text-lg">
              <span title="Australia">🇦🇺</span>
              <span title="Philippines">🇵🇭</span>
              <span title="India">🇮🇳</span>
            </span>
          </p>
          <p className="text-center md:text-right">
            © {new Date().getFullYear()} Growth Monster. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  </footer>
);
