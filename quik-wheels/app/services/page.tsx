import type { Metadata } from "next";
import { Handshake, Route, ShieldCheck, Truck } from "lucide-react";

export const metadata: Metadata = { title: "Services — QUIK WHEELS American Trucking & Transportation" };

const CAPABILITIES = [
  {
    Icon: Truck,
    title: "Interstate Freight Transportation",
    body: "Over-the-road and regional freight movement executed by qualified CDL professionals operating under strict regulatory compliance.",
  },
  {
    Icon: Route,
    title: "Coordinated Dispatch & Routing",
    body: "Direct dispatch communication that aligns load schedules, dock appointments, and driver Hours of Service for smooth transit.",
  },
  {
    Icon: Handshake,
    title: "Owner-Operator Capacity",
    body: "Professional carrier support for independent truck owners seeking organized freight coordination and dependable operational backing.",
  },
  {
    Icon: ShieldCheck,
    title: "Compliance-Driven Execution",
    body: "Every haul is backed by pre-trip and post-trip inspection routines, safe load securement, and transparent documentation.",
  },
] as const;

export default function Page() {
  return (
    <main className="flex-1">
      {/* EDITORIAL HEADER + WIDE HIGHWAY IMAGE */} 
      <section className="bg-off-white py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <p className="font-mono text-mono-md text-accent-dark-text uppercase tracking-widest tabular-nums" data-design-text-token="mono-md">
              TRANSPORTATION SERVICES | USDOT 4447631
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance" data-design-text-token="display-lg">
              Dependable Freight Movement Across American Highways.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty" data-design-text-token="body-lg">
              QUIK WHEELS provides structured, safety-minded transportation capabilities focused on consistent execution and clear communication from pickup to delivery.
            </p>
          </div>
          <img
            src="/images/photo-6.png"
            alt="Modern American semi-truck and trailer cruising on an open interstate highway"
            className="w-full h-auto max-h-[460px] object-cover rounded-md border border-outline-variant"
          />
        </div>
      </section>

      {/* CORE TRANSPORTATION CAPABILITIES */}
      <section className="bg-light-surface py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="max-w-2xl mb-section-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm" data-design-text-token="headline-lg">
              Transportation Capabilities
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              Our service model centers on disciplined highway execution, equipment readiness, and responsive dispatch coordination.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {CAPABILITIES.map(({ Icon, title, body }) => (
              <article key={title} className="p-gutter-xl border border-outline-variant rounded-md bg-off-white flex flex-col gap-gutter-md">
                <Icon className="text-light-primary w-6 h-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                  {title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-primary-navy text-light-on-primary py-section-md">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary" data-design-text-token="headline-lg">
              Connect With QUIK WHEELS.
            </h2>
            <p className="font-body text-body-md text-outline" data-design-text-token="body-md">
              Have questions about our transportation operations or driving opportunities? Reach our team directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-colors duration-state-change ease-state-change"
            >
              <span data-design-text-token="label-lg">CONTACT OUR TEAM</span>
            </a>
            <a
              href="/application"
              className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-sm border border-outline text-light-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-deep-navy transition-colors duration-state-change ease-state-change"
            >
              <span data-design-text-token="label-lg">APPLY NOW</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
