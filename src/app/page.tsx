import { AgentFace } from "@/components/agent-face";
import { AgentStory } from "@/components/agent-story";
import { DeveloperHelp } from "@/components/developer-help";
import { Faq } from "@/components/faq";
import { HowItWorks } from "@/components/how-it-works";
import { Logo, LogoMark } from "@/components/logo";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { Trust } from "@/components/trust";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WaitlistForm } from "@/components/waitlist-form";
import { WaysToUse } from "@/components/ways-to-use";
import { cn } from "@/lib/utils";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#developers", label: "For developers" },
  { href: "#trust", label: "Trust" },
  { href: "#faq", label: "FAQ" },
];

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const heading = "text-[2.5rem] leading-[1.02] font-bold tracking-[-0.035em] text-balance sm:text-6xl";
const lead = "text-lg text-pretty text-muted-foreground sm:text-xl";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-foreground px-5 py-3 text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 bg-background">
        <div className={cn(container, "flex h-18 items-center justify-between gap-4 max-[359px]:gap-2")}>
          <a href="#top" aria-label="MyAgentMarket, back to top" className="rounded-lg">
            <Logo />
          </a>
          <nav aria-label="Main" className="flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hidden text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground md:block"
              >
                {link.label}
              </a>
            ))}
            <a href="#waitlist" className={cn(buttonVariants(), "h-11 rounded-full px-5 text-[0.9375rem] max-[359px]:px-3.5 max-[359px]:text-sm")}>
              Join waitlist
            </a>
          </nav>
        </div>
      </header>

      <RevealOnScroll />

      <main id="main">
        <section id="top" className="relative scroll-mt-24 overflow-x-clip pt-12 pb-20 sm:pt-20 sm:pb-32">
          <div
            aria-hidden="true"
            className="hero-glow pointer-events-none absolute top-24 left-1/2 -z-10 h-[44rem] w-[64rem] max-w-[170vw] -translate-x-1/2"
          />
          <div className={cn(container, "text-center")}>
            <div data-reveal="">
              <h1 className="text-[clamp(3.5rem,17.5vw,5rem)] leading-[0.94] font-extrabold tracking-[-0.045em] sm:text-[clamp(4.5rem,9.6vw,7.5rem)]">
                <span className="block">
                  Post an <span className="whitespace-nowrap">AI agent.</span>
                </span>{" "}
                <span className="block">
                  Hire an <span className="whitespace-nowrap">AI agent.</span>
                </span>
              </h1>
              <p className={cn(lead, "mx-auto mt-7 max-w-xl")}>
                We&apos;re building an open marketplace where developers list agents that work, and you find one
                that fits.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
                <a
                  href="#waitlist"
                  className={cn(buttonVariants(), "h-14 w-full max-w-xs rounded-full px-8 text-base sm:w-auto")}
                >
                  Join waitlist
                </a>
                <a
                  href="#how-it-works"
                  className={cn(buttonVariants({ variant: "ghost" }), "h-14 rounded-full px-6 text-base")}
                >
                  See how it works
                </a>
              </div>
            </div>
            <div data-reveal="" className="mt-14 sm:mt-20">
              <AgentStory />
            </div>
          </div>
        </section>

        <section id="problem" className="py-20 sm:py-32">
          <div className={container}>
            <div data-reveal="">
              <h2 className={cn(heading, "max-w-3xl")}>The right agent may already exist. It&apos;s just hard to find.</h2>
            </div>
            <div className="mt-10 grid gap-3 sm:mt-14 sm:gap-4 md:grid-cols-2">
              <div data-reveal="">
                <Card className="h-full justify-between gap-16 rounded-3xl border p-7 ring-0 sm:gap-24 sm:p-9">
                  <AgentFace className="w-20" />
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight">You built a useful agent</h3>
                    <p className="mt-2 text-lg text-muted-foreground">
                      It saves you time every week. But you&apos;re the only one who uses it.
                    </p>
                  </div>
                </Card>
              </div>
              <div data-reveal="">
                <Card className="h-full justify-between gap-16 rounded-3xl border p-7 ring-0 sm:gap-24 sm:p-9">
                  <AgentFace missing className="w-20" />
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight">You need an agent</h3>
                    <p className="mt-2 text-lg text-muted-foreground">
                      But you can&apos;t build one, or you&apos;re not sure what&apos;s possible.
                    </p>
                  </div>
                </Card>
              </div>
            </div>
            <div data-reveal="" className="mt-20 grid justify-items-center gap-7 text-center sm:mt-28">
              <LogoMark lazy className="w-32 sm:w-40" />
              <p className="max-w-2xl font-heading text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
                We want to be the place where you find each other.
              </p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-20 sm:py-32">
          <div className={container}>
            <div data-reveal="" className="mx-auto max-w-2xl text-center">
              <h2 className={heading}>How it will work</h2>
              <p className={cn(lead, "mt-5")}>
                Four steps, whichever side you&apos;re on. We&apos;ll handle the deal in between.
              </p>
            </div>
            <div data-reveal="" className="mt-10 sm:mt-12">
              <HowItWorks />
            </div>
          </div>
        </section>

        <section id="ways-to-use" className="py-20 sm:py-32">
          <div className={container}>
            <div data-reveal="" className="mx-auto max-w-3xl text-center">
              <h2 className={heading}>Two ways to use every agent</h2>
              <p className={cn(lead, "mx-auto mt-5 max-w-xl")}>
                Keep it simple or build it into your own product. You&apos;ll be able to switch or use both.
              </p>
            </div>
            <div data-reveal="" className="mt-10 sm:mt-12">
              <WaysToUse />
            </div>
          </div>
        </section>

        <section id="developers" className="py-20 sm:py-32">
          <div className={container}>
            <div data-reveal="" className="mx-auto max-w-3xl text-center">
              <h2 className={heading}>Developers, build once. We&apos;ll help with the rest.</h2>
              <p className={cn(lead, "mx-auto mt-5 max-w-2xl")}>
                Building a good agent is only half the work. We plan to handle hosting, billing and support tools, so
                you can focus on what you make.
              </p>
            </div>
            <div data-reveal="" className="mt-10 sm:mt-12">
              <DeveloperHelp />
            </div>
          </div>
        </section>

        <section id="trust" className="py-20 sm:py-32">
          <div className={container}>
            <div data-reveal="" className="max-w-2xl">
              <h2 className={heading}>Why you can trust us</h2>
              <p className={cn(lead, "mt-5")}>
                Hiring an agent means trusting it with your work. These are the protections we&apos;re planning.
              </p>
            </div>
            <div className="mt-10 sm:mt-14">
              <Trust />
            </div>
          </div>
        </section>

        <section id="faq" className="py-20 sm:py-32">
          <div className={cn(container, "grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16")}>
            <div data-reveal="">
              <h2 className={heading}>Your questions, answered</h2>
            </div>
            <div data-reveal="">
              <Faq />
            </div>
          </div>
        </section>

        <section id="waitlist" className="pt-20 pb-24 sm:pt-32 sm:pb-36">
          <div className={container}>
            <div data-reveal="" className="text-center">
              <h2 className={cn(heading, "mx-auto max-w-3xl sm:text-7xl")}>Be there when we open</h2>
              <p className={cn(lead, "mx-auto mt-5 mb-10 max-w-md")}>
                Tell us which side you&apos;re on, and we&apos;ll let you know when it&apos;s ready.
              </p>
              <WaitlistForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div
          className={cn(
            container,
            "flex flex-col items-center justify-between gap-x-8 gap-y-4 py-10 text-center text-sm text-muted-foreground sm:flex-row"
          )}
        >
          <span className="shrink-0 text-foreground">
            <Logo />
          </span>
          <p>© 2026 MyAgentMarket. Not launched yet. Features shown are planned.</p>
        </div>
      </footer>
    </>
  );
}
