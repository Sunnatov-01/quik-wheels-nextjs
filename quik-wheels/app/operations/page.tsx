import type { Metadata } from "next";
import { ListChecks, Package, Phone, Truck, Waypoints, Wrench } from "lucide-react";

export const metadata: Metadata = { title: "Operations — QUIK WHEELS American Trucking & Transportation" };

const OPERATIONAL_PILLARS = [
  {
    Icon: Truck,
    title: "Transportation Operations",
    body: "Organized load execution across American freight lanes with clear pickup and delivery expectations.",
  },
  {
    Icon: Waypoints,
    title: "Dispatch & Coordination",
    body: "Structured planning that keeps routes practical, schedules realistic, and transitions smooth.",
  },
  {
    Icon: Phone,
    title: "Driver Communication",
    body: "Direct access to operational support when dock details, weather, or routing require quick answers.",
  },
  {
    Icon: Wrench,
    title: "Equipment Readiness",
    body: "Disciplined inspection habits and preventive upkeep to keep equipment road-ready.",
  },
  {
    Icon: Package,
    title: "Freight Movement",
    body: "Reliable handling from dock departure to final sign-off, built around accountability.",
  },
  {
    Icon: ListChecks,
    title: "Operational Standards",
    body: "Consistent compliance, documentation accuracy, and professional conduct at every stop.",
    balance: true,
  },
] as const;

export default function Page() {
  return (
    <main className="flex-1">
      {/* OPERATIONS HERO */}
      <section className="bg-primary-navy text-light-on-primary py-section-md md:py-section-lg border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <p className="font-mono text-mono-md text-accent uppercase tracking-widest tabular-nums" data-design-text-token="mono-md">
              OPERATIONAL EXCELLENCE | MC 1752184
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              Precision Behind Every Dispatch.
            </h1>
            <p className="font-body text-body-lg text-outline text-pretty" data-design-text-token="body-lg">
              Strong driving careers depend on strong operations. We structure dispatch, equipment readiness, and driver communication so every mile runs with clarity.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/images/photo-7.png"
              alt="Modern trucking dispatch and operations center with route planning displays"
              className="w-full h-auto aspect-video object-cover rounded-md border border-outline/20"
            />
          </div>
        </div>
      </section>

      {/* SIX OPERATIONAL PILLARS */}
      <section className="bg-off-white py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {OPERATIONAL_PILLARS.map((pillar) => {
              const Icon = pillar.Icon;
              return (
                <article key={pillar.title} className="bg-light-surface border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
                  <Icon className="text-light-primary w-6 h-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                    {pillar.title}
                  </h2>
                  <p
                    className={`font-body text-body-md text-light-on-surface-variant${"balance" in pillar ? " text-balance" : ""}`}
                    data-design-text-token="body-md"
                  >
                    {pillar.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISUAL SHOWCASE BAND */}
      <section className="bg-light-surface py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7">
            <img
              src="/images/photo-2.png"
              alt="Organized American distribution yard with modern semi-trucks"
              className="w-full h-auto aspect-video object-cover rounded-md border border-outline-variant"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
              Your Experience Deserves the Right Opportunity.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              If you value an operation that respects your time and communicates like professionals, explore our open driving paths.
            </p>
            <div className="pt-gutter-sm">
              <a
                href="/application"
                className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-colors duration-state-change ease-state-change"
              >
                <span data-design-text-token="label-lg">APPLY NOW</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
