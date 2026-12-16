import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, ChevronDown } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Footer } from "@/components/Footer";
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
export const LEADERSHIP_URL = buildUtmUrl("https://naturallyabundant.me", {
  campaign: "services-leadership",
  content: "services-dropdown-leadership",
  medium: "referral",
});

export const Layout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 font-bold text-xl tracking-tight hover:opacity-90 transition-opacity"
          >
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png"
              alt="Growth Monster"
              className="w-10 h-10 object-contain"
            />
            GROWTH<span className="text-primary">MONSTER</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <a
              href="/#about"
              className="transition-colors hover:text-primary text-muted-foreground"
            >
              About Us
            </a>
            <a
              href="#testimonials"
              className="transition-colors hover:text-primary text-muted-foreground"
            >
              Testimonials
            </a>
            <a
              href="/process"
              className="transition-colors hover:text-primary text-muted-foreground"
            >
              Our Process
            </a>
            <a
              href="/accelerator-optin"
              className="transition-colors hover:text-primary text-muted-foreground"
            >
              Accelerator
            </a>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-primary text-muted-foreground outline-none">
                Solutions <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuItem asChild>
                  <a href="/my-growth-monster" className="cursor-pointer">
                    My Growth Monster
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/saas" className="cursor-pointer">
                    Growth App
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={LEAD_GEN_OFFER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    Lead Generation
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={AUTOMATION_OFFER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    Growth System
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={MANAGED_AGENTS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    Managed Agents
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={REAL_ESTATE_LEADS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    Real Estate Pay Per Deal
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={MEMBERSHIP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    Growth Membership
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-primary text-muted-foreground outline-none">
                Resources <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <a href="/growth-plan" className="cursor-pointer">
                    Growth Plan
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/diagnostic" className="cursor-pointer">
                    Growth Diagnostic
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/roadmap-optin" className="cursor-pointer">
                    Growth Roadmap
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/ad-audit-optin" className="cursor-pointer">
                    Ad Performance Audit
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/challenge-optin" className="cursor-pointer">
                    Client Growth Challenge
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    Personal Growth Portal
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="#roi-calculator" className="cursor-pointer">
                    ROI Calculator
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              className="rounded-full shadow-lg shadow-primary/20"
              asChild
            >
              <a href="/growth-audit">Growth Audit</a>
            </Button>
          </nav>

          {/* Mobile / Tablet Nav */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] sm:w-[400px] overflow-y-auto"
            >
              <nav className="flex flex-col gap-4 mt-8 pb-8">
                <SheetClose asChild>
                  <a
                    href="/#about"
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    About Us
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a
                    href="#testimonials"
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    Testimonials
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a
                    href="/process"
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    Our Process
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a
                    href="/accelerator-optin"
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    Accelerator
                  </a>
                </SheetClose>

                <div className="flex flex-col gap-2">
                  <span className="text-lg font-medium text-foreground">
                    Solutions
                  </span>
                  <SheetClose asChild>
                    <a
                      href="/my-growth-monster"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      My Growth Monster
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="/saas"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Growth App
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href={LEAD_GEN_OFFER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Lead Generation
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href={AUTOMATION_OFFER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Growth System
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href={MANAGED_AGENTS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Managed Agents
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href={REAL_ESTATE_LEADS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Real Estate Pay Per Deal
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href={MEMBERSHIP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Growth Membership
                    </a>
                  </SheetClose>
                </div>

                <SheetClose asChild>
                  <a
                    href="/saas"
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    Growth App
                  </a>
                </SheetClose>

                <div className="flex flex-col gap-2 mt-2 border-t border-border/50 pt-4">
                  <span className="text-sm font-bold text-foreground uppercase tracking-wider">
                    Resources
                  </span>
                  <SheetClose asChild>
                    <a
                      href="/growth-plan"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Growth Plan
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="/diagnostic"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Growth Diagnostic
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="/roadmap-optin"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Growth Roadmap
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="/ad-audit-optin"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Ad Performance Audit
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="/challenge-optin"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Client Growth Challenge
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href={PORTAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Personal Growth Portal
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="#roi-calculator"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      ROI Calculator
                    </a>
                  </SheetClose>
                </div>
                <SheetClose asChild>
                  <Button className="mt-4 w-full rounded-full" asChild>
                    <a href="/growth-audit">Growth Audit</a>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
};
