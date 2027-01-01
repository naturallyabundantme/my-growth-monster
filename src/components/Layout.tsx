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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Footer } from "@/components/Footer";

const BOOKING_LINK = "/#book-session";

const PAGE = "/";

const NAV_LINKS = [
  { label: "Why", href: `${PAGE}#process` },
  { label: "Audit", href: `${PAGE}#growth-audit` },
  { label: "Solution", href: `${PAGE}#build` },
  { label: "Results", href: `${PAGE}#testimonials` },
  { label: "FAQ", href: `${PAGE}#faq` },
];

// Mirrors the footer's Free Resources list exactly (same order, same links).
const FREE_RESOURCES = [
  { label: "Growth Audit", href: `${PAGE}#growth-audit` },
  { label: "Growth Plan", href: "/growth-plan" },
  { label: "Funnel Audit", href: "/funnel-audit-optin" },
  { label: "90-Day Growth Roadmap", href: "/roadmap-optin" },
  { label: "5-Day Client Growth Challenge", href: "/challenge-optin" },
  { label: "Ad Creative Performance", href: "/ad-audit-optin" },
];

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <a
            href={PAGE}
            className="flex min-w-0 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-tight hover:opacity-90 transition-opacity"
          >
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png"
              alt="Growth Monster"
              className="h-10 w-10 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(6,226,122,0.35)]"
            />
            {/* Hand-scrawled "my" sitting in front of the wordmark. */}
            <span className="relative inline-flex items-baseline mr-1">
              <span className="logo-mark font-hand -rotate-[9deg] translate-y-[1px] text-[2rem] leading-none text-primary">
                my
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 40 8"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-[3px] left-0 h-[7px] w-full text-primary/70"
                fill="none"
              >
                <path
                  d="M1 5.5C8 2.5 16 6.5 24 4.5C30 3 35 5 39 3.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span>
              GROWTH<span className="logo-mark text-primary">MONSTER</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5 text-[13px] font-medium">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="whitespace-nowrap rounded-md px-2.5 py-2 text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground outline-none">
                Free Resources <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <DropdownMenuLabel className="pb-1">
                  <span className="block text-xs font-bold uppercase tracking-wider text-foreground">
                    Free Resources
                  </span>
                </DropdownMenuLabel>
                {FREE_RESOURCES.map((item, index) => (
                  <div key={item.label}>
                    {index === 2 && <DropdownMenuSeparator />}
                    <DropdownMenuItem asChild>
                      <a href={item.href} className="cursor-pointer">
                        {item.label}
                      </a>
                    </DropdownMenuItem>
                  </div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              className="ml-2 h-11 rounded-full px-5 text-sm font-bold shadow-lg shadow-primary/25"
              asChild
            >
              <a href={BOOKING_LINK}>Book Audit</a>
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

                <div className="flex flex-col gap-4 mt-2 border-t border-border/50 pt-4">
                  <span className="text-sm font-bold text-foreground uppercase tracking-wider">
                    Free Resources
                  </span>
                  {FREE_RESOURCES.map((item) => (
                    <SheetClose asChild key={item.label}>
                      <a
                        href={item.href}
                        className="text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                      >
                        {item.label}
                      </a>
                    </SheetClose>
                  ))}
                </div>

                <SheetClose asChild>
                  <Button className="mt-4 w-full rounded-full" asChild>
                    <a href={BOOKING_LINK}>Book Audit</a>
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
