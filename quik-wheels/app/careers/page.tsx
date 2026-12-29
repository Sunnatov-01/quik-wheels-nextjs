import type { Metadata } from "next";
import { ChevronDown, CircleCheck, Phone } from "lucide-react";

export const metadata: Metadata = { title: "Careers — QUIK WHEELS Driver Recruitment" };

const COMPANY_DRIVER_HIGHLIGHTS = [
  "Direct dispatch communication",
  "Clear safety and operating standards",
] as const;

const OWNER_OPERATOR_HIGHLIGHTS = [
  "Business-to-business respect",
  "Organized load coordination",
] as const;

const REASONS = [
  {
    title: "Honest Communication",
    body: "Straightforward answers from recruiting and dispatch—no exaggerated promises.",
  },
  {
    title: "Driver Respect",
    body: "Your road experience and professional judgment are valued across our team.",
  },
  {
    title: "Disciplined Operations",
    body: "Organized load planning and clear expectations before every dispatch.",
  },
  {
    title: "Real Opportunity",
    body: "Clear paths for both Company Drivers and independent Owner-Operators.",
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "What opportunities are available?",
    answer: "QUIK WHEELS offers driving opportunities for both experienced Company Drivers and independent Owner-Operators.",
    defaultOpen: true,
  },
  {
    question: "How do I apply?",
    answer: "Visit our Application page, select either the Company Driver or Owner-Operator path, and submit your details for our recruiting team to review.",
  },
  {
    question: "What information should I prepare?",
    answer: "Have your current CDL details, recent driving history, and preferred contact information ready so our recruiting team can review your background accurately.",
  },
  {
    question: "How can I contact recruiting?",
    answer: "Call our recruiting line directly at (740) 313-2673 or email quikwheels@gmail.com.",
  },
] as const;

export default function Page() {
  return (
    <main className="flex-1">
      {/* CAREERS HERO */}
      <section className="bg-primary-navy text-light-on-primary py-section-md md:py-section-lg border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <p className="font-mono text-mono-md text-accent uppercase tracking-widest tabular-nums" data-design-text-token="mono-md">
              DRIVER CAREERS | MC 1752184
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              MORE THAN A JOB. YOUR NEXT MOVE.
            </h1>
            <p className="font-body text-body-lg text-outline text-pretty" data-design-text-token="body-lg">
              Explore driving opportunities with QUIK WHEELS.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="/application"
                className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-colors duration-state-change ease-state-change"
              >
                <span data-design-text-token="label-lg">APPLY NOW</span>
              </a>
              <a
                href="tel:7403132673"
                className="inline-flex items-center gap-gutter-sm font-mono text-mono-md text-light-on-primary hover:text-accent transition-colors duration-state-change ease-state-change tabular-nums"
              >
                <Phone className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>(740) 313-2673</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/images/photo-8.png"
              alt="View from inside a modern American semi-truck cab looking down an open interstate at sunrise"
              className="w-full h-auto aspect-[4/3] object-cover rounded-md border border-outline/20"
            />
          </div>
        </div>
      </section>

      {/* TWO OPPORTUNITY SECTIONS */}
      <section className="bg-off-white py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* COMPANY DRIVER SECTION */}
          <article className="bg-light-surface border border-outline-variant rounded-md p-gutter-xl md:p-section-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-accent-dark-text uppercase tracking-wider" data-design-text-token="mono-sm">
                OPPORTUNITY 01 — COMPANY DRIVER
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
                Drive With a Carrier Built Around Clarity.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                Built for experienced CDL drivers seeking a steady, professional environment. You work directly with an organized dispatch team that communicates clearly, respects your Hours of Service, and values your experience on the road.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                {COMPANY_DRIVER_HIGHLIGHTS.map((item) => (
                  <div key={item} className="flex items-center gap-gutter-sm text-light-on-surface">
                    <CircleCheck className="text-light-primary w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-body text-body-sm" data-design-text-token="body-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="/application?role=company-driver"
                className="w-full lg:w-auto inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-deep-navy transition-colors duration-state-change ease-state-change"
              >
                <span data-design-text-token="label-lg">APPLY AS COMPANY DRIVER</span>
              </a>
            </div>
          </article>

          {/* OWNER-OPERATOR SECTION */}
          <article className="bg-primary-navy text-light-on-primary border border-primary-navy rounded-md p-gutter-xl md:p-section-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-accent uppercase tracking-wider" data-design-text-token="mono-sm">
                OPPORTUNITY 02 — OWNER-OPERATOR
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary" data-design-text-token="headline-lg">
                YOUR TRUCK. YOUR BUSINESS. MORE OPPORTUNITY.
              </h2>
              <p className="font-body text-body-md text-outline text-pretty" data-design-text-token="body-md">
                Designed for independent CDL truck owners who want to partner with a serious American carrier. We provide organized freight coordination, responsive operational support, and transparent communication so you can focus on running your truck.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                {OWNER_OPERATOR_HIGHLIGHTS.map((item) => (
                  <div key={item} className="flex items-center gap-gutter-sm text-light-on-primary">
                    <CircleCheck className="text-accent w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-body text-body-sm" data-design-text-token="body-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="/application?role=owner-operator"
                className="w-full lg:w-auto inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-colors duration-state-change ease-state-change"
              >
                <span data-design-text-token="label-lg">APPLY AS OWNER-OPERATOR</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* WHY DRIVERS SHOULD CONSIDER QUIK WHEELS */}
      <section className="bg-light-surface py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="max-w-2xl mb-section-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm" data-design-text-token="headline-lg">
              Why Drivers Choose QUIK WHEELS
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              We focus on the fundamentals that matter most to experienced CDL professionals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {REASONS.map(({ title, body }) => (
              <div key={title} className="p-gutter-lg border border-outline-variant rounded-md bg-off-white flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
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

      {/* RECRUITMENT FAQ ACCORDION */}
      <section className="bg-off-white py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="mb-section-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-xs" data-design-text-token="headline-lg">
              Recruitment FAQ
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              Straight answers to common questions before you apply.
            </p>
          </div>
          {/* COMPONENT: accordion-group */}
          <div data-component-id="accordion-group" data-component-type="accordion" data-component-variant="group" className="flex flex-col gap-gutter-md">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                name="faq-group"
                open={"defaultOpen" in item ? item.defaultOpen : undefined}
                className="group border border-outline-variant rounded-md bg-light-surface"
              >
                <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
                  <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">
                    {item.question}
                  </span>
                  <ChevronDown
                    className="text-light-on-surface-variant w-6 h-6 shrink-0 group-open:rotate-180 transition-transform duration-state-change ease-state-change"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs border-t border-outline-variant">
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
                    {item.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-primary-navy text-light-on-primary py-section-md">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary" data-design-text-token="display-md">
              LET&apos;S GET YOU MOVING.
            </h2>
            <p className="font-body text-body-md text-outline" data-design-text-token="body-md">
              Choose your driving path and connect with QUIK WHEELS recruiting today.
            </p>
          </div>
          <a
            href="/application"
            className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-colors duration-state-change ease-state-change shrink-0"
          >
            <span data-design-text-token="label-lg">APPLY NOW</span>
          </a>
        </div>
      </section>
    </main>
  );
}
