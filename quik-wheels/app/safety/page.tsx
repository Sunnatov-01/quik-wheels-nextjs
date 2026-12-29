import type { Metadata } from "next";
import { Brain, ClipboardCheck, Clock, Gavel, Truck, Wrench } from "lucide-react";

export const metadata: Metadata = { title: "Safety & Compliance — QUIK WHEELS American Trucking & Transportation" };

const SAFETY_PRINCIPLES = [
  {
    Icon: ClipboardCheck,
    title: "Pre-Trip & Post-Trip Inspections",
    body: "Consistent daily walk-arounds covering brakes, tires, lighting, coupling, and fluid integrity before and after every run.",
  },
  {
    Icon: Brain,
    title: "Driver Responsibility",
    body: "Alert, defensive driving habits, safe following distances, and proactive communication during severe weather or road hazards.",
  },
  {
    Icon: Clock,
    title: "Hours of Service Awareness",
    body: "Dispatch planning that respects federal Hours of Service limits and supports well-rested, compliant driving.",
  },
  {
    Icon: Wrench,
    title: "Vehicle Maintenance Principles",
    body: "Prompt reporting and resolution of mechanical issues so equipment stays roadworthy and dependable.",
  },
  {
    Icon: Gavel,
    title: "Regulatory Compliance",
    body: "Adherence to FMCSA and DOT standards across driver qualification, ELD logging, and roadside readiness.",
  },
  {
    Icon: Truck,
    title: "Safe Freight Transportation",
    body: "Proper weight distribution, securement verification, and careful dock maneuvering at every facility.",
  },
] as const;

export default function Page() {
  return (
    <main className="flex-1">
      {/* SAFETY HERO */}
      <section className="bg-deep-navy text-light-on-primary py-section-md md:py-section-lg border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <p className="font-mono text-mono-md text-accent uppercase tracking-widest tabular-nums" data-design-text-token="mono-md">
              SAFETY &amp; COMPLIANCE | USDOT 4447631
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              SAFETY IS PART OF EVERY MILE.
            </h1>
            <p className="font-body text-body-lg text-outline text-pretty" data-design-text-token="body-lg">
              At QUIK WHEELS, safe highway execution is a shared responsibility between dispatch, maintenance, and every CDL professional behind the wheel.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src="/images/photo-3.png"
              alt="Professional CDL driver inspecting semi-truck tires and brakes before departure"
              className="w-full h-auto aspect-[4/3] object-cover rounded-md border border-outline/20"
            />
          </div>
        </div>
      </section>

      {/* SAFETY PHILOSOPHY & CORE PRINCIPLES */}
      <section className="bg-light-surface py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="max-w-3xl mb-section-sm flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
              Our Safety Philosophy
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty" data-design-text-token="body-lg">
              No load schedule outweighs the safety of our drivers or the motoring public. We build realistic operational expectations so drivers never feel pressured to cut corners on inspections, rest, or highway judgment.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {SAFETY_PRINCIPLES.map(({ Icon, title, body }) => (
              <article key={title} className="p-gutter-xl border border-outline-variant rounded-md bg-off-white flex flex-col gap-gutter-sm">
                <Icon className="text-light-primary w-6 h-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                  {title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RECRUITING CTA */}
      <section className="bg-primary-navy text-light-on-primary py-section-md">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary" data-design-text-token="headline-lg">
              Drive With a Carrier That Takes Safety Seriously.
            </h2>
            <p className="font-body text-body-md text-outline" data-design-text-token="body-md">
              Learn about our Company Driver and Owner-Operator opportunities or start your application today.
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
