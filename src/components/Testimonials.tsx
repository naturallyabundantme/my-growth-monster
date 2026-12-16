import { Card } from "@/components/ui/card";

export const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="py-16 md:py-24 bg-muted/30 border-y border-border/40"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Client Logos Slider */}
        <div className="text-center mb-8">
          <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase mb-6">
            Present & Past Clients
          </p>
        </div>
        <div className="w-full overflow-hidden opacity-60 grayscale hover:grayscale-0 transition-all duration-500 mb-20 [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div className="flex gap-12 md:gap-20 items-center w-max animate-marquee hover:[animation-play-state:paused]">
            {[1, 2, 3, 4].map((set) => (
              <div key={set} className="flex gap-12 md:gap-20 items-center">
                <img
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/579c6768-577a-41e4-94d1-f5c18873847f.png"
                  alt="First National"
                  className="h-8 md:h-10 object-contain dark:invert"
                />
                <img
                  src="https://vibe.filesafe.space/1797406855886078559/attachments/134f705e-1497-49a0-94d6-638d3e3bbf9a.png"
                  alt="BuyIt4U"
                  className="h-8 md:h-10 object-contain dark:invert"
                />
                <svg
                  viewBox="0 0 215 56"
                  role="img"
                  aria-label="Launcha"
                  className="h-8 md:h-10 w-auto fill-[#A8A8A8] dark:fill-[#B5B5B5]"
                >
                  <text
                    x="0"
                    y="44"
                    fontFamily="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
                    fontSize="46"
                    fontWeight="700"
                    letterSpacing="-1.5"
                  >
                    Launc
                    <tspan fill="#404040" className="dark:fill-[#6B7280]">
                      h
                    </tspan>
                    a
                  </text>
                </svg>
                <img
                  src="https://vibe.filesafe.space/1797406855886078559/attachments/d4d5ca77-92d9-4ece-b67b-b37e84f72fb3.png"
                  alt="Kraft People"
                  className="h-8 md:h-10 object-contain dark:invert"
                />
                <img
                  src="https://vibe.filesafe.space/1797406855886078559/attachments/1dba6563-c1b3-4ca2-8c01-6c792c697e3c.png"
                  alt="The Off-Grid Shop"
                  className="h-8 md:h-10 object-contain dark:invert"
                />
                <img
                  src="https://vibe.filesafe.space/1797406855886078559/attachments/ecdced79-6dfa-4cb0-b196-cd041f032ede.png"
                  alt="Mi Co"
                  className="h-8 md:h-10 object-contain dark:invert"
                />
                <img
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/776fb6ad-6f30-49a9-9b75-62737b8f449e.png"
                  alt="Ray White"
                  className="h-8 md:h-10 object-contain dark:invert"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Client Success Stories
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Hear from the businesses we've
            helped scale.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {/* Anna Woodley */}
          <Card className="border-border/50 bg-card overflow-hidden break-inside-avoid">
            <div className="aspect-video w-full bg-black">
              <video
                src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f95ed6eaf8d2b.mp4"
                controls
                preload="none"
                poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66fc9cd946783e3a55966c89.png"
                className="w-full h-full object-cover"
              ></video>
            </div>
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="font-semibold tracking-tight text-xl">
                Anna Woodley
              </h3>
              <p className="text-sm text-muted-foreground">
                Entice Digital Marketing
              </p>
            </div>
          </Card>

          {/* Marnie Ndour */}
          <Card className="border-border/50 bg-card overflow-hidden break-inside-avoid">
            <div className="aspect-video w-full bg-black">
              <video
                src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447789b902a06ab2882.mp4"
                controls
                preload="none"
                poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05eb6baa129ee.png"
                className="w-full h-full object-cover"
              ></video>
            </div>
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="font-semibold tracking-tight text-xl">
                Marnie Ndour
              </h3>
              <p className="text-sm text-muted-foreground">SpaDigitals</p>
            </div>
          </Card>

          {/* Reisha Terene (Text) */}
          <Card className="border-border/50 bg-card overflow-hidden flex flex-col break-inside-avoid">
            <div className="flex flex-col space-y-1.5 p-6 flex-1">
              <h3 className="font-semibold tracking-tight text-xl">
                Reisha Terene
              </h3>
              <div className="mt-4 text-sm text-muted-foreground italic leading-relaxed">
                "Hi Josh, When we first started these sessions I was still very
                much caught up in the reactiveness... I accept that I am 100% in
                control of how I allow events, comments, external factors &amp;
                internal fear-based thinking create my reality/experience...
                Thanks to you Josh &amp; your willingness to listen without
                judgement &amp; grounding through simple strategies &amp; ways
                of thinking that have assisted me in getting to the place that I
                am."
              </div>
            </div>
          </Card>

          {/* Santosh */}
          <Card className="border-border/50 bg-card overflow-hidden break-inside-avoid">
            <div className="aspect-video w-full bg-black">
              <video
                src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05e73b2a129ef.mp4"
                controls
                preload="none"
                poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b122d3bfb6841.png"
                className="w-full h-full object-cover"
              ></video>
            </div>
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="font-semibold tracking-tight text-xl">Santosh</h3>
            </div>
          </Card>

          {/* Milo */}
          <Card className="border-border/50 bg-card overflow-hidden break-inside-avoid">
            <div className="aspect-video w-full bg-black">
              <video
                src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/d8eb103f-d691-4eeb-af78-044ef22a4738.mp4"
                controls
                preload="none"
                poster="https://vibe.filesafe.space/1777526272359360677/attachments/0069cd14-b43c-4407-bd7f-1d07a5e7d5f0.png"
                className="w-full h-full object-cover"
              ></video>
            </div>
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="font-semibold tracking-tight text-xl">Milo</h3>
              <p className="text-sm text-muted-foreground">
                Mi Co. Design &amp; Drafting
              </p>
            </div>
          </Card>

          {/* Reisha Terene (Video) */}
          <Card className="border-border/50 bg-card overflow-hidden break-inside-avoid">
            <div className="aspect-video w-full bg-black">
              <video
                src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f954816af8d2d.mp4"
                controls
                preload="none"
                poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b12fabdfb6842.png"
                className="w-full h-full object-cover"
              ></video>
            </div>
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="font-semibold tracking-tight text-xl">
                Reisha Terene
              </h3>
            </div>
          </Card>

          {/* Lainie (Text) */}
          <Card className="border-border/50 bg-card overflow-hidden flex flex-col break-inside-avoid">
            <div className="flex flex-col space-y-1.5 p-6 flex-1">
              <h3 className="font-semibold tracking-tight text-xl">Lainie</h3>
              <div className="mt-4 text-sm text-muted-foreground italic leading-relaxed">
                “…Very informative and knowledgeable…” - Lainie
              </div>
            </div>
          </Card>

          {/* Ann-Maree (Text) */}
          <Card className="border-border/50 bg-card overflow-hidden flex flex-col break-inside-avoid">
            <div className="flex flex-col space-y-1.5 p-6 flex-1">
              <h3 className="font-semibold tracking-tight text-xl">
                Ann-Maree
              </h3>
              <p className="text-sm text-muted-foreground">
                SelectWise Property Group
              </p>
              <div className="mt-4 text-sm text-muted-foreground italic leading-relaxed">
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
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
