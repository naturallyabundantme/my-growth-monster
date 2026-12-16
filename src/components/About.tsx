import {
  CheckCircle2,
  Compass,
  Target,
  TrendingUp,
  Bot,
  Users,
  Settings,
  Brain,
  Cpu,
  Receipt,
  Globe,
  Sparkles,
} from "lucide-react";

export const About = () => {
  return (
    <section
      id="about"
      className="pt-16 pb-10 md:pt-24 md:pb-14 relative overflow-hidden bg-background"
    >
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            Who We Are
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tight text-foreground">
            Engineering <span className="text-primary">End-to-End</span> Growth
            Ecosystems
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We create and manage self-improving growth systems — empowering
            service-based businesses, agencies, and consultants to achieve
            sustainable success through data-driven strategies and intelligent
            automation that gets smarter over time.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-semibold text-foreground/80">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Data-Driven
              Strategy
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Profitable Leads
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Smart
              Automations
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Ethical Sales
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Culture of
              Leadership
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-24">
          <div className="p-6 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Compass className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Strategy</h3>
            <p className="text-sm text-muted-foreground">
              Build a clear, data-driven roadmap that aligns every growth effort
              with your bigger vision.
            </p>
          </div>
          <div className="p-6 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Leads</h3>
            <p className="text-sm text-muted-foreground">
              Escape the feast or famine cycle with a predictable flow of
              qualified prospects.
            </p>
          </div>
          <div className="p-6 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Sales</h3>
            <p className="text-sm text-muted-foreground">
              Convert more prospects into high-paying clients with proven sales
              systems.
            </p>
          </div>
          <div className="p-6 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Automation</h3>
            <p className="text-sm text-muted-foreground">
              Reclaim your time while intelligent systems handle the heavy
              lifting 24/7.
            </p>
          </div>
          <div className="p-6 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Leadership</h3>
            <p className="text-sm text-muted-foreground">
              Build an empowered, high-performing team that drives sustainable
              success.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-8">
            <h3 className="text-3xl md:text-4xl font-bold leading-tight">
              The Saturated Wilds: <br />
              <span className="text-primary">Every Hero Needs a Map</span>
            </h3>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                You didn't build your business to spend your days screaming into
                a digital void. You built it because you have a vision, an offer
                that works, and a driving desire to create a lasting impact.
              </p>
              <p>
                But let's be honest: the digital landscape has changed. It's a
                radically saturated, chaotic jungle. Every day, you face
                prohibitive lead costs, shifting algorithms, and the exhausting
                reality that customers scroll past in a fleeting 1.3-second
                window.
              </p>
              <p>
                Trying to force growth through the "Old Way"—brute-force
                messaging and fragmented tech—burns out your team and drains
                your capital.
              </p>
              <p className="font-bold text-foreground">
                You are the hero of this growth story. But even the most
                resilient heroes shouldn't have to fight the ecosystem just to
                survive it.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-muted relative shadow-2xl">
              <img
                src="https://vibe.filesafe.space/1797406855886078559/assets/b2f3aba1-6e40-4660-8e9c-5738fbc869ac.jpg"
                alt="Visionary Leader"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 md:right-10">
                <p className="text-white text-xl font-medium italic pr-24 md:pr-0">
                  "Stop the grind. Start the growth."
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-20 h-20 md:w-32 md:h-32 bg-primary rounded-2xl flex items-center justify-center shadow-xl rotate-12">
              <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-primary-foreground" />
            </div>
          </div>
        </div>

        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Your Partner in Growth Ecology
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            We don't believe in screaming louder. We believe in building better
            environments. We guide visionaries away from unpredictable traps
            into a sustainable, thriving business habitat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {[
            {
              title: "Behavioural Psychology",
              desc: "Mastering the 'System 1' processor. We engineer copy and visuals for the 1.3-second subconscious decision window.",
              icon: Brain,
            },
            {
              title: "Efficient Systems",
              desc: "Nature thrives through interconnected systems. We structure funnels as a holistic ecology where every piece feeds the next.",
              icon: Settings,
            },
            {
              title: "Integrated Tech",
              desc: "Scaling human emotion with AI. Algorithmic alignment combines platform mechanics with advanced creative flywheels.",
              icon: Cpu,
            },
            {
              title: "Profitable Management",
              desc: "EPIC Ad Formula (Engage, Present, Illustrate, Convert) built to neutralise resistance and optimise media spend.",
              icon: Receipt,
            },
            {
              title: "Biological Harmony",
              desc: "Biological harmony in team performance. Our global team operates across cultural borders for peak performance.",
              icon: Globe,
            },
            {
              title: "Growth Mindset",
              desc: "Always learning and accepting feedback to excel and be the best possible version.",
              icon: Sparkles,
            },
          ].map((pillar, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl bg-secondary/5 border border-border/50 hover:bg-secondary/10 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <pillar.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-xl font-bold mb-3">{pillar.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
