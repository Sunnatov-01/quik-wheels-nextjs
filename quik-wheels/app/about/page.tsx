import type { Metadata } from "next";
import { Clock, Handshake, ShieldCheck, Users } from "lucide-react";

export const metadata: Metadata = { title: "About QUIK WHEELS — American Trucking & Transportation" };

const VALUES = [
  {
    Icon: Handshake,
    title: "Integrity",
    body: "We communicate directly and honor our commitments to drivers and partners.",
  },
  {
    Icon: ShieldCheck,
    title: "Safety",
    body: "Compliance, thorough inspections, and sound judgment never take a back seat.",
  },
  {
    Icon: Clock,
    title: "Reliability",
    body: "Consistent follow-through from initial dispatch through final delivery.",
  },
  {
    Icon: Users,
    title: "Driver Respect",
    body: "Experienced CDL professionals are the backbone of everything we haul.",
  },
] as const;

export default function Page() {
  return (
    <main className="flex-1">
      {/* EDITORIAL HERO */}
      <section className="bg-primary-navy text-light-on-primary py-section-md md:py-section-lg border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <p className="font-mono text-mono-md text-accent uppercase tracking-widest tabular-nums" data-design-text-token="mono-md">
              ABOUT QUIK WHEELS | MC 1752184
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              Built on Straightforward American Trucking.
            </h1>
            <p className="font-body text-body-lg text-outline max-w-prose text-pretty" data-design-text-token="body-lg">
              QUIK WHEELS is an American transportation carrier dedicated to dependable freight execution and long-term relationships with experienced CDL drivers and Owner-Operators.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/images/photo-5.png"
              alt="Experienced American CDL driver standing beside a modern semi-truck cab"
              className="w-full h-auto aspect-[4/3] object-cover rounded-md border border-outline/20"
            />
          </div>
        </div>
      </section>

      {/* WHO WE ARE & OUR MISSION */}
      <section className="bg-light-surface py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md pr-0 lg:pr-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
              Who We Are
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty" data-design-text-token="body-lg">
              QUIK WHEELS operates as a focused American trucking company under MC 1752184 and USDOT 4447631. We believe a carrier’s reputation is earned through daily accountability—between dispatchers, safety personnel, and the drivers who move freight across the country.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Instead of overpromising, we focus on clear expectations, organized logistics, and honest communication with every professional who represents our name on the highway.
            </p>
          </div>
          <div className="lg:col-span-6 bg-off-white border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md justify-center">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
              Our Mission
            </h2>
            <p className="font-body text-body-lg text-light-on-surface text-pretty" data-design-text-token="body-lg">
              To deliver reliable American freight transportation while building a carrier environment where experienced Company Drivers and Owner-Operators are respected, supported, and set up for steady progress.
            </p>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-off-white py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="max-w-2xl mb-section-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm" data-design-text-token="headline-lg">
              Our Values
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              Every decision in our operation comes back to four core principles.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {VALUES.map(({ Icon, title, body }) => (
              <article key={title} className="bg-light-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <Icon className="text-light-primary w-6 h-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
                  {title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH TO TRANSPORTATION & DRIVER RELATIONSHIPS */}
      <section className="bg-light-surface py-section-md md:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <div className="p-gutter-xl border border-outline-variant rounded-md flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
              Our Approach to Transportation
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Modern freight transportation demands preparation, clean coordination, and realistic scheduling. We align dispatch planning with driver hours, highway conditions, and equipment readiness so loads move smoothly without unnecessary pressure.
            </p>
          </div>
          <div className="p-gutter-xl border border-outline-variant rounded-md flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
              Driver Relationships
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              We value drivers who take pride in their craft. From your first conversation with our recruiting team to your daily coordination with dispatch, you can expect a professional, two-way relationship built on mutual respect.
            </p>
          </div>
        </div>
      </section>

      {/* CTA TO EXPLORE CAREERS */}
      <section className="bg-primary-navy text-light-on-primary py-section-md">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance" data-design-text-token="headline-lg">
              DRIVE WITH PURPOSE. MOVE FORWARD WITH QUIK WHEELS.
            </h2>
            <p className="font-body text-body-md text-outline" data-design-text-token="body-md">
              Explore current opportunities for experienced Company Drivers and Owner-Operators.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <a
              href="/careers"
              className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-colors duration-state-change ease-state-change"
            >
              <span data-design-text-token="label-lg">EXPLORE CAREERS</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
