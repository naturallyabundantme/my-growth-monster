import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Search,
  PenTool,
  Rocket,
  LineChart,
  ClipboardList,
  FileText,
  Users,
  CheckSquare,
  Target,
  UserSearch,
  Megaphone,
  Video,
  Mails,
  Settings,
  PlayCircle,
  ShieldCheck,
  Bell,
  BarChart,
  Activity,
  RefreshCw,
  TrendingUp,
} from "lucide-react";

const phaseCardBase =
  "relative bg-card/40 backdrop-blur-xl border-white/10 shadow-2xl overflow-hidden group hover:border-primary/50 hover:-translate-y-3 hover:shadow-[0_20px_50px_-12px_hsl(var(--primary)/0.3)] transition-all duration-500";
const phaseAccentBar =
  "absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary to-primary/20 opacity-80 group-hover:w-2 group-hover:opacity-100 transition-all duration-300 z-20";
const phaseOverlay =
  "absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none";
const phaseHeaderBase =
  "border-b border-border/50 pb-6 bg-card/50 relative overflow-hidden";
const phaseShine =
  "absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none";
const phaseIconWrap =
  "w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 group-hover:bg-primary/20 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300 shadow-sm group-hover:shadow-primary/20";
const stepWrap =
  "flex gap-4 group/item hover:-translate-y-1 transition-transform duration-300";
const stepIconBox =
  "mt-1 bg-background p-2 rounded-lg border border-border/50 shrink-0 h-fit group-hover/item:border-primary/50 group-hover/item:bg-primary/10 transition-all duration-300";

export const Process = () => (
  <section
    id="process"
    className="py-16 md:py-24 relative bg-secondary/5 border-y border-border/40"
  >
    <div className="container mx-auto px-4 max-w-5xl">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">
          Our Step-by-Step Growth Implementation
        </h2>
        <p className="text-xl text-muted-foreground">
          We follow a rigorous methodology to ensure every component of your
          growth system is built effectively.
        </p>
      </div>

      <div className="space-y-12">
        {/* Phase 1 */}
        <Card className={phaseCardBase}>
          <div className={phaseAccentBar}></div>
          <div className={phaseOverlay}></div>
          <CardHeader className={phaseHeaderBase}>
            <div className={phaseShine}></div>
            <div className="flex items-center gap-5 relative z-10">
              <div className={phaseIconWrap}>
                <Search className="h-7 w-7 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1.5 tracking-tight text-foreground">
                  Phase 1: Foundation & Strategy
                </CardTitle>
                <p className="text-muted-foreground text-sm md:text-base">
                  Mapping your unique business landscape to ensure we build on
                  solid ground.
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <ClipboardList className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Discovery & Alignment
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We start by understanding your vision, uncovering hidden
                  market opportunities, and gathering the essential assets to
                  fuel your campaign.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <FileText className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Core Message Architecture
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Together, we define your most profitable market, sharpen your
                  messaging, and construct an irresistible offer that speaks
                  directly to your ideal client.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <Users className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Performance Audit
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We analyse your existing audience data, past campaigns, and
                  current conversion metrics to identify immediate leverage
                  points.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <CheckSquare className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Strategic Kick-Off
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We present your comprehensive growth blueprint, ensuring
                  complete alignment on the path forward before a single ad is
                  built.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Phase 2 */}
        <Card className={phaseCardBase}>
          <div className={phaseAccentBar}></div>
          <div className={phaseOverlay}></div>
          <CardHeader className={phaseHeaderBase}>
            <div className={phaseShine}></div>
            <div className="flex items-center gap-5 relative z-10">
              <div className={phaseIconWrap}>
                <PenTool className="h-7 w-7 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1.5 tracking-tight text-foreground">
                  Phase 2: Pre-Launch Design & Build
                </CardTitle>
                <p className="text-muted-foreground text-sm md:text-base">
                  Engineering the psychological and technical components of your
                  growth machine.
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <Target className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Profit Modeling
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We establish clear, mathematical KPIs to ensure every dollar
                  spent is tracked and optimised for measurable return on
                  investment.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <UserSearch className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Deep Market Intelligence
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We conduct exhaustive research into your competitors and ideal
                  buyers, finding the psychological triggers that drive them to
                  act.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <Megaphone className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Behavioural Copywriting
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our team crafts compelling, pattern-interrupting ad copy, 'Big
                  Ideas', and high-converting landing page concepts engineered
                  to capture attention.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <Video className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Creative & Video Direction
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We provide proven scripts and expert guidance for your video
                  assets, ensuring your visual content aligns perfectly with the
                  strategy.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <Mails className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Automated Conversion Systems
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We build your entire backend infrastructure—from
                  high-converting funnels to automated email and SMS nurturing
                  sequences that close leads on autopilot.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <CheckSquare className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Rigorous Stress Testing
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Before anything goes live, we run exhaustive quality assurance
                  protocols across every integration and touchpoint to guarantee
                  a flawless user experience.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Phase 3 */}
        <Card className={phaseCardBase}>
          <div className={phaseAccentBar}></div>
          <div className={phaseOverlay}></div>
          <CardHeader className={phaseHeaderBase}>
            <div className={phaseShine}></div>
            <div className="flex items-center gap-5 relative z-10">
              <div className={phaseIconWrap}>
                <Rocket className="h-7 w-7 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1.5 tracking-tight text-foreground">
                  Phase 3: Campaign Launch
                </CardTitle>
                <p className="text-muted-foreground text-sm md:text-base">
                  Igniting your growth engine with precision and control.
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <Settings className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Technical Architecture Setup
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We configure advanced pixel tracking, custom conversion
                  events, and pristine data pipelines so we can measure exactly
                  what's driving revenue.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <PlayCircle className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Strategic Deployment
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We select the highest-potential creative assets and deploy
                  your campaigns into the market with calculated precision.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <ShieldCheck className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Live Environment Monitoring
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We actively monitor platform approvals and run real-time
                  quality checks as traffic begins flowing through your new
                  ecosystem.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <Bell className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  The Green Light
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You get the official notification: your growth machine is
                  live, data is flowing, and your new customer acquisition
                  system is officially active.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Phase 4 */}
        <Card className={phaseCardBase}>
          <div className={phaseAccentBar}></div>
          <div className={phaseOverlay}></div>
          <CardHeader className={phaseHeaderBase}>
            <div className={phaseShine}></div>
            <div className="flex items-center gap-5 relative z-10">
              <div className={phaseIconWrap}>
                <LineChart className="h-7 w-7 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1.5 tracking-tight text-foreground">
                  Phase 4: Post-Launch Optimisation & Scaling
                </CardTitle>
                <p className="text-muted-foreground text-sm md:text-base">
                  Turning initial traction into predictable, compounding growth.
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <BarChart className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Transparent Reporting
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We implement clear, accessible reporting dashboards so you
                  always know exactly how your campaigns are performing and what
                  your ROI is.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <Activity className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Data-Driven Iteration
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We analyse the initial market response, rapidly identifying
                  what's working and ruthlessly cutting what isn't, based on
                  hard data.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <RefreshCw className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Continuous Creative Testing
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We run systematic daily optimisations and split-tests on new
                  copy, images, and videos to consistently drive down your cost
                  per acquisition.
                </p>
              </div>
            </div>
            <div className={stepWrap}>
              <div className={stepIconBox}>
                <TrendingUp className="h-5 w-5 text-primary group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1.5 group-hover/item:text-primary transition-colors duration-300">
                  Strategic Scaling
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Once we hit your target KPIs, we follow a disciplined,
                  risk-managed approach to scale your budget, maximising your
                  profit and market share.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
);
