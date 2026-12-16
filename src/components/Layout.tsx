import { ReactNode } from "react";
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

const BOOKING_LINK = "/my-growth-monster#book-session";

const PAGE = "/my-growth-monster";

const NAV_LINKS = [
  { label: "Growth Audit", href: `${PAGE}#growth-audit` },
  { label: "The Program", href: `${PAGE}#continuity` },
  { label: "Results", href: `${PAGE}#testimonials` },
  { label: "FAQ", href: `${PAGE}#faq` },
];

const SOLUTIONS = [
  { label: "My Growth Monster", href: PAGE, external: false },
  { label: "Growth App", href: "/saas", external: false },
  { label: "Lead Generation", href: LEAD_GEN_OFFER_URL, external: true },
  { label: "Growth System", href: AUTOMATION_OFFER_URL, external: true },
  { label: "Managed Agents", href: MANAGED_AGENTS_URL, external: true },
  {
    label: "Real Estate Pay Per Deal",
    href: REAL_ESTATE_LEADS_URL,
    external: true,
  },
  { label: "Growth Membership", href: MEMBERSHIP_URL, external: true },
  { label: "Personal Growth Portal", href: PORTAL_URL, external: true },
];

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <a
            href={PAGE}
            className="flex items-center gap-2 font-bold text-xl tracking-tight hover:opacity-90 transition-opacity"
          >
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png"
              alt="Growth Monster"
              className="w-10 h-10 object-contain"
            />
            GROWTH<span className="text-primary">MONSTER</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-primary text-muted-foreground"
              >
                {link.label}
              </a>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-primary text-muted-foreground outline-none">
                Solutions <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {SOLUTIONS.map((item) => (
                  <DropdownMenuItem key={item.label} asChild>
                    <a
                      href={item.href}
                      className="cursor-pointer"
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {item.label}
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              className="rounded-full shadow-lg shadow-primary/20"
              asChild
            >
              <a href={BOOKING_LINK}>Book a Session</a>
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
                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.label}>
                    <a
                      href={link.href}
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}

                <div className="flex flex-col gap-2 mt-2 border-t border-border/50 pt-4">
                  <span className="text-sm font-bold text-foreground uppercase tracking-wider">
                    Solutions
                  </span>
                  {SOLUTIONS.map((item) => (
                    <SheetClose asChild key={item.label}>
                      <a
                        href={item.href}
                        className="text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {item.label}
                      </a>
                    </SheetClose>
                  ))}
                </div>

                <SheetClose asChild>
                  <Button className="mt-4 w-full rounded-full" asChild>
                    <a href={BOOKING_LINK}>Book a Session</a>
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
