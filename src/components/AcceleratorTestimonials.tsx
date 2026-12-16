import { Card, CardContent } from "@/components/ui/card";

export const AcceleratorTestimonials = () => {
  return (
    <section className="py-16 md:py-24 border-b border-border/40">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            Verified Outcomes
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
            Client Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real partners sharing real results from a system they now own and
            run themselves.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {/* Anna Woodley */}
          <Card className="bg-card border-border/50 overflow-hidden break-inside-avoid hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
            <div
              className="relative w-full bg-black"
              style={{ aspectRatio: "16/9" }}
            >
              <video
                controls
                poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66fc9cd946783e3a55966c89.png"
                preload="none"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f95ed6eaf8d2b.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <CardContent className="p-6">
              <blockquote className="mb-4 text-sm italic leading-relaxed text-muted-foreground">
                "The single best investment into our client acquisition.
                Delivers the exact infrastructure needed to stop relying on
                sporadic word-of-mouth."
              </blockquote>
              <div className="flex items-center gap-3 border-t border-border/40 pt-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                  AW
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Anna Woodley
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Entice Digital Marketing
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Marnie Ndour */}
          <Card className="bg-card border-border/50 overflow-hidden break-inside-avoid hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
            <div
              className="relative w-full bg-black"
              style={{ aspectRatio: "16/9" }}
            >
              <video
                controls
                poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05eb6baa129ee.png"
                preload="none"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447789b902a06ab2882.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                  MN
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Marnie Ndour
                  </p>
                  <p className="text-xs text-muted-foreground">SpaDigitals</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reisha Terene (Text) */}
          <Card className="bg-card border-border/50 overflow-hidden flex flex-col break-inside-avoid hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6 flex flex-col flex-1">
              <h3 className="font-semibold text-xl text-foreground mb-2">
                Reisha Terene
              </h3>
              <div className="text-sm text-muted-foreground italic leading-relaxed flex-1">
                "Hi Josh, When we first started these sessions I was still very
                much caught up in the reactiveness... I accept that I am 100% in
                control of how I allow events, comments, external factors &
                internal fear-based thinking create my reality/experience...
                Thanks to you Josh & your willingness to listen without
                judgement & grounding through simple strategies & ways of
                thinking that have assisted me in getting to the place that I
                am."
              </div>
            </CardContent>
          </Card>

          {/* Santosh */}
          <Card className="bg-card border-border/50 overflow-hidden break-inside-avoid hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
            <div
              className="relative w-full bg-black"
              style={{ aspectRatio: "16/9" }}
            >
              <video
                controls
                poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b122d3bfb6841.png"
                preload="none"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05e73b2a129ef.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <CardContent className="p-6">
              <blockquote className="mb-4 text-sm italic leading-relaxed text-muted-foreground">
                "Clean systems engineering and automated growth engines that
                replaced agency fluff with clear, mathematical acquisition
                tracking."
              </blockquote>
              <div className="flex items-center gap-3 border-t border-border/40 pt-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                  SK
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Santosh
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Growth Partner Client
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Milo */}
          <Card className="bg-card border-border/50 overflow-hidden break-inside-avoid hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
            <div
              className="relative w-full bg-black"
              style={{ aspectRatio: "16/9" }}
            >
              <video
                controls
                poster="https://vibe.filesafe.space/1777526272359360677/attachments/0069cd14-b43c-4407-bd7f-1d07a5e7d5f0.png"
                preload="none"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/d8eb103f-d691-4eeb-af78-044ef22a4738.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                  ML
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Milo</p>
                  <p className="text-xs text-muted-foreground">
                    Mi Co. Design & Drafting
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reisha Terene (Video) */}
          <Card className="bg-card border-border/50 overflow-hidden break-inside-avoid hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
            <div
              className="relative w-full bg-black"
              style={{ aspectRatio: "16/9" }}
            >
              <video
                controls
                poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b12fabdfb6842.png"
                preload="none"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f954816af8d2d.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <CardContent className="p-6">
              <blockquote className="mb-4 text-sm italic leading-relaxed text-muted-foreground">
                "Grounding through simple strategies and ways of thinking has
                assisted me in getting to where I am. A new respect for running
                with clarity rather than reactiveness."
              </blockquote>
              <div className="flex items-center gap-3 border-t border-border/40 pt-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                  RT
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Reisha Terene
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Private Practice Partner
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lainie */}
          <Card className="bg-card border-border/50 overflow-hidden flex flex-col break-inside-avoid hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6 flex flex-col flex-1">
              <h3 className="font-semibold text-xl text-foreground mb-2">
                Lainie
              </h3>
              <div className="text-sm text-muted-foreground italic leading-relaxed flex-1">
                "…Very informative and knowledgeable…"
              </div>
            </CardContent>
          </Card>

          {/* Cheyne Kilburn — Google Review */}
          <Card className="bg-card border-border/50 overflow-hidden flex flex-col break-inside-avoid hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                  CK
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    Cheyne Kilburn
                  </p>
                  <p className="text-xs text-muted-foreground">Google Review</p>
                </div>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white border border-border/50 shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
                    />
                  </svg>
                </span>
              </div>
              <div
                className="flex items-center gap-1 mb-3 text-sm"
                aria-label="5 out of 5 stars"
              >
                {"★★★★★".split("").map((s, idx) => (
                  <span key={idx} className="text-amber-400">
                    {s}
                  </span>
                ))}
                <span className="ml-1.5 text-xs text-muted-foreground">
                  5.0
                </span>
              </div>
              <div className="text-sm text-muted-foreground italic leading-relaxed flex-1">
                "Beautiful little taste of the quality heartfelt work that
                Kushner does. Even in a short time I was helped gain clarity and
                perspective and felt so heard. Very grateful for such an
                experience."
              </div>
            </CardContent>
          </Card>

          {/* Ann-Maree */}
          <Card className="bg-card border-border/50 overflow-hidden flex flex-col break-inside-avoid hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6 flex flex-col flex-1">
              <h3 className="font-semibold text-xl text-foreground mb-1">
                Ann-Maree
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                SelectWise Property Group
              </p>
              <div className="text-sm text-muted-foreground italic leading-relaxed flex-1">
                "Prachi and the Growth Monster team were exceptional to work
                with. They immediately stepped in to create a key marketing
                document I required within an extremely tight timeframe. Despite
                the 24-hour turnaround request, the final proposal was delivered
                to a very high professional standard, aligned perfectly with my
                current branding and marketing direction, and met the brief
                exactly as requested. I truly appreciated the responsiveness,
                attention to detail, and efficiency of the entire GM team. Thank
                you for delivering such a polished result so quickly."
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
