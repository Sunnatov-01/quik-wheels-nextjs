import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  CircleCheck,
  ClipboardCheck,
  Headset,
  MessagesSquare,
  Network,
  Phone,
  Shield,
  SteeringWheel,
  Truck,
} from "lucide-react";

export const metadata: Metadata = { title: "QUIK WHEELS — American Trucking & Driver Recruitment" };

const WHY_ITEMS = [
  {
    Icon: MessagesSquare,
    title: "Driver-Focused Communication",
    body: "Direct, honest updates from dispatch and recruiting without runaround or unanswered calls.",
  },
  {
    Icon: Network,
    title: "Professional Operations",
    body: "Structured load planning and coordination designed to respect your time on the road.",
  },
  {
    Icon: Shield,
    title: "Commitment to Safety",
    body: "Rigorous inspection habits, regulatory compliance, and safe decision-making on every corridor.",
  },
  {
    Icon: Headset,
    title: "Reliable Support",
    body: "Responsive team backing when schedules shift, weather hits, or dock details need clarity.",
  },
  {
    Icon: Award,
    title: "Respect for Driver Experience",
    body: "Your CDL skill and road judgment are treated as essential assets to our entire operation.",
  },
  {
    Icon: ClipboardCheck,
    title: "Clear Expectations",
    body: "Transparent onboarding, route standards, and carrier policies explained upfront.",
  },
] as const;

const OPERATIONS_CHECKLIST = [
  "Coordinated dispatch and load planning",
  "Equipment readiness and preventive upkeep",
] as const;

const SAFETY_ITEMS = [
  {
    title: "Vehicle Inspections",
    body: "Thorough pre-trip and post-trip checks on every unit.",
  },
  {
    title: "Regulatory Compliance",
    body: "Strict adherence to FMCSA and DOT operating rules.",
  },
  {
    title: "Driver Responsibility",
    body: "Defensive highway awareness and weather discipline.",
  },
  {
    title: "Professional Standards",
    body: "Safe loading, securement, and Hours of Service respect.",
  },
] as const;

const RECRUITMENT_STEPS = [
  {
    number: "01",
    title: "CHOOSE YOUR OPPORTUNITY",
    body: "Select either the Company Driver or Owner-Operator path based on your CDL goals.",
  },
  {
    number: "02",
    title: "COMPLETE YOUR APPLICATION",
    body: "Submit your driving background, CDL credentials, and contact details securely.",
  },
  {
    number: "03",
    title: "RECRUITING TEAM REVIEW",
    body: "Our recruiting specialists review your qualifications and reach out directly.",
  },
  {
    number: "04",
    title: "NEXT STEPS & ONBOARDING",
    body: "Align on expectations, complete orientation requirements, and get ready to roll.",
  },
] as const;

export default function Page() {
  return (
    <main className="flex-1">
      {/* SECTION 2: CINEMATIC HERO */}
      <section className="relative bg-deep-navy text-light-on-primary overflow-hidden">
        <img
          src="/images/photo-1.png"
          alt="Modern American semi-truck hauling freight on an open interstate highway at golden hour"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-deep-navy/85 md:bg-transparent md:bg-gradient-to-r md:from-deep-navy/95 md:via-deep-navy/80 md:to-deep-navy/40"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-md md:py-section-lg min-h-[600px] flex flex-col justify-center">
          <div className="max-w-2xl flex flex-col gap-gutter-lg">
            <h1
              data-component-id="typography-display"
              data-component-type="typography"
              data-component-variant="display"
              data-design-text-token="display-lg"
              className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance"
            >
              YOUR NEXT MILE STARTS HERE.
            </h1>
            <p className="font-body text-body-lg text-outline max-w-prose text-pretty" data-design-text-token="body-lg">
              QUIK WHEELS is an American trucking and transportation carrier built for experienced Company Drivers and Owner-Operators who expect straight answers, disciplined operations, and genuine respect on every haul.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a
                href="/application"
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change ease-state-change"
              >
                <span data-design-text-token="label-lg">APPLY NOW</span>
              </a>
              <a
                href="#opportunities"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm border border-outline bg-deep-navy/60 text-light-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-primary-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-state-change ease-state-change"
              >
                <span data-design-text-token="label-lg">EXPLORE OPPORTUNITIES</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OPPORTUNITIES */}
      <section id="opportunities" className="bg-off-white py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="max-w-2xl mb-section-sm flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
              Built for Drivers Who Expect More.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty" data-design-text-token="body-lg">
              Whether you want to operate company-maintained equipment or run under your own authority as an independent partner, choose the path that fits your career.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            {/* CARD A: COMPANY DRIVERS */}
            <article
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="h-full bg-light-surface border border-outline-variant rounded-md p-gutter-xl md:p-section-sm flex flex-col justify-between gap-gutter-xl"
            >
              <div className="flex flex-col gap-gutter-lg">
                <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
                  <span className="font-mono text-mono-md text-light-primary uppercase tracking-wider" data-design-text-token="mono-md">
                    COMPANY DRIVERS
                  </span>
                  <SteeringWheel className="text-light-primary w-6 h-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface text-balance" data-design-text-token="headline-md">
                  DRIVE WITH A COMPANY THAT VALUES YOUR EXPERIENCE.
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                  Step into a driving role centered on transparent dispatch communication, consistent operational support, and a leadership team that understands life on the interstate. No guesswork—just clear expectations and professional standards from day one.
                </p>
              </div>
              <footer>
                <a
                  href="/application?role=company-driver"
                  data-component-id="button-secondary"
                  data-component-type="button"
                  data-component-variant="secondary"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-sm md:px-gutter-xl py-3.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg uppercase tracking-normal md:tracking-wider hover:bg-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
                >
                  <span data-design-text-token="label-lg">APPLY AS COMPANY DRIVER</span>
                </a>
              </footer>
            </article>

            {/* CARD B: OWNER-OPERATORS */}
            <article
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="h-full bg-primary-navy text-light-on-primary border border-primary-navy rounded-md p-gutter-xl md:p-section-sm flex flex-col justify-between gap-gutter-xl"
            >
              <div className="flex flex-col gap-gutter-lg">
                <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline/20">
                  <span className="font-mono text-mono-md text-accent uppercase tracking-wider" data-design-text-token="mono-md">
                    OWNER-OPERATORS
                  </span>
                  <Truck className="text-accent w-6 h-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="font-headline text-headline-md text-light-on-primary text-balance" data-design-text-token="headline-md">
                  YOUR TRUCK. YOUR BUSINESS. MORE OPPORTUNITY.
                </h3>
                <p className="font-body text-body-md text-outline text-pretty" data-design-text-token="body-md">
                  Partner with an American carrier that treats independent truck owners like business peers. Benefit from organized freight coordination, responsive dispatch, and straightforward communication designed to keep your operation moving forward.
                </p>
              </div>
              <footer>
                <a
                  href="/application?role=owner-operator"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-sm md:px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-normal md:tracking-wider hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change ease-state-change"
                >
                  <span data-design-text-token="label-lg">APPLY AS OWNER-OPERATOR</span>
                </a>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY QUIK WHEELS? */}
      <section className="bg-light-surface py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
                Why QUIK WHEELS?
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                A carrier is only as strong as the people behind the wheel. Our standards are built around six practical commitments we uphold on every load.
              </p>
              <div className="pt-gutter-sm">
                <a
                  href="/about"
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-accent-dark-text transition-colors duration-state-change ease-state-change"
                >
                  <span data-design-text-token="label-lg">Read our company philosophy</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {WHY_ITEMS.map(({ Icon, title, body }) => (
                <article key={title} className="p-gutter-lg border border-outline-variant rounded-md bg-off-white flex flex-col gap-gutter-sm">
                  <Icon className="text-light-primary w-6 h-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
                    {title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OPERATIONS */}
      <section className="bg-light-surface-container-low py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7">
              <img
                src="/images/photo-2.png"
                alt="Clean modern American semi-trucks positioned at a distribution facility at dawn"
                className="w-full h-auto aspect-video object-cover rounded-md border border-outline-variant"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
                Disciplined American Freight Operations.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                From highway linehaul to distribution center coordination, QUIK WHEELS operates with clean equipment standards, organized dispatch workflows, and dependable freight movement across American corridors.
              </p>
              <div className="flex flex-col gap-gutter-sm pt-gutter-xs border-t border-outline-variant">
                {OPERATIONS_CHECKLIST.map((item) => (
                  <div key={item} className="flex items-center gap-gutter-sm text-light-on-surface">
                    <CircleCheck className="text-accent-dark-text w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-body text-body-md" data-design-text-token="body-md">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <div>
                <a
                  href="/operations"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm border border-light-primary text-light-primary font-label text-label-lg uppercase tracking-wider hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change ease-state-change"
                >
                  <span data-design-text-token="label-lg">EXPLORE OPERATIONS</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SAFETY FIRST */}
      <section className="bg-primary-navy text-light-on-primary py-section-md md:py-section-lg">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary text-balance" data-design-text-token="display-md">
                SAFETY IS PART OF EVERY MILE.
              </h2>
              <p className="font-body text-body-lg text-outline text-pretty" data-design-text-token="body-lg">
                Professionalism on the highway starts before the key turns. We hold every driver and every dispatch decision to consistent safety standards.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
                {SAFETY_ITEMS.map(({ title, body }) => (
                  <div key={title} className="p-gutter-md rounded-md bg-deep-navy border border-outline/20">
                    <h3 className="font-title text-title-md text-accent mb-gutter-xs" data-design-text-token="title-md">
                      {title}
                    </h3>
                    <p className="font-body text-body-sm text-outline" data-design-text-token="body-sm">
                      {body}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-gutter-sm">
                <a href="/safety" className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-accent hover:underline">
                  <span data-design-text-token="label-lg">View our Safety &amp; Compliance standards</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <img
                src="/images/photo-3.png"
                alt="Professional truck driver conducting a pre-trip wheel and brake safety inspection"
                className="w-full h-auto aspect-[4/3] object-cover rounded-md border border-outline/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: RECRUITMENT PROCESS */}
      <section className="bg-light-surface py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="max-w-2xl mb-section-sm flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
              A Clear Path to the Driver’s Seat.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Our four-step recruiting process keeps your application moving without unnecessary friction.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {RECRUITMENT_STEPS.map(({ number, title, body }) => (
              <div key={number} className="p-gutter-lg border border-outline-variant rounded-md bg-off-white flex flex-col gap-gutter-md">
                <span className="font-mono text-headline-md text-accent-dark-text tabular-nums" data-design-text-token="headline-md">
                  {number}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface uppercase tracking-wide" data-design-text-token="title-md">
                  {title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: STRONG CONVERSION SECTION */}
      <section className="relative bg-deep-navy text-light-on-primary overflow-hidden">
        <img
          src="/images/photo-4.png"
          alt="Sleek dark navy semi-truck on an open American highway at dusk"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-deep-navy/95 via-deep-navy/85 to-deep-navy/50"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-lg flex flex-col items-start gap-gutter-lg">
          <div className="max-w-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary text-balance" data-design-text-token="display-md">
              READY FOR YOUR NEXT OPPORTUNITY?
            </h2>
            <p className="font-body text-body-lg text-outline text-pretty" data-design-text-token="body-lg">
              Your experience matters. Take the next step and connect with QUIK WHEELS.
            </p>
            <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
              <a
                href="/application"
                data-component-id="button-with-icon"
                data-component-type="button"
                data-component-variant="with-icon"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change ease-state-change"
              >
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span data-design-text-token="label-lg">START YOUR APPLICATION</span>
              </a>
              <a
                href="tel:7403132673"
                className="inline-flex items-center gap-gutter-sm font-mono text-mono-md text-light-on-primary hover:text-accent transition-colors duration-state-change ease-state-change tabular-nums"
              >
                <Phone className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span data-design-text-token="mono-md">(740) 313-2673</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
