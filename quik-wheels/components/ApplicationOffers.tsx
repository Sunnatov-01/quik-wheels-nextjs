import {
  BadgeCheck,
  Car,
  DollarSign,
  Fuel,
  Headset,
  Phone,
  ShieldCheck,
  Truck,
  Users,
  Wrench,
} from "lucide-react";

const OFFERS = [
  {
    Icon: Users,
    title: "Hiring Solo & Team",
    description: "Company Drivers & Owner-Operators welcome.",
  },
  {
    Icon: Truck,
    title: "Power Only & Dry Van",
    description: "Consistent freight lanes nationwide.",
  },
  {
    Icon: DollarSign,
    title: "$13,000+ Weekly Gross",
    description: "Top-tier earning potential & fast settlements.",
  },
  {
    Icon: Fuel,
    title: "Fuel Discounts",
    description: "Major savings at truck stops across the US.",
  },
  {
    Icon: Wrench,
    title: "15% Repair Discount",
    description: "Save at our fully equipped in-house truck repair shop.",
  },
  {
    Icon: Car,
    title: "Free Car Parking",
    description: "Secure yard parking for company drivers' personal vehicles.",
  },
  {
    Icon: BadgeCheck,
    title: "Plates Provided",
    description: "Base plate program available for Owner-Operators.",
  },
  {
    Icon: ShieldCheck,
    title: "No Hold Money",
    description: "Zero escrow, 100% transparent pay & settlements.",
  },
  {
    Icon: Headset,
    title: "24/7 Dispatch Team",
    description: "Professional, responsive US dispatch support.",
  },
] as const;

export default function ApplicationOffers() {
  return (
    <section aria-labelledby="why-join-heading" className="flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-md">
        <h2 id="why-join-heading" className="font-headline text-headline-md text-light-on-surface">
          Why Join Quik Wheels?
        </h2>
        <span className="font-mono text-mono-sm text-accent-dark-text uppercase tracking-wider tabular-nums">
          MC 1752184
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {OFFERS.map(({ Icon, title, description }) => (
          <article
            key={title}
            className="bg-light-surface border border-outline-variant rounded-md p-4 flex items-start gap-3"
          >
            <div className="w-9 h-9 rounded-sm bg-light-surface-container flex items-center justify-center shrink-0 text-accent-dark-text">
              <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <h3 className="font-title text-title-md text-light-on-surface leading-snug">
                {title}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant leading-snug">
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="bg-primary-navy text-light-on-primary rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-body text-body-sm text-outline">
          Questions? Call Recruiting:
        </span>
        <a
          href="tel:7403132673"
          className="inline-flex items-center gap-1.5 font-mono text-mono-md text-accent hover:underline tabular-nums"
        >
          <Phone className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>(740) 313-2673</span>
        </a>
      </div>
    </section>
  );
}
