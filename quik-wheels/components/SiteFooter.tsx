import { Mail, Phone } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/services", label: "Services" },
      { href: "/operations", label: "Operations" },
    ],
  },
  {
    heading: "Drivers",
    links: [
      { href: "/safety", label: "Safety" },
      { href: "/careers", label: "Careers" },
      { href: "/application", label: "Application" },
      { href: "/contact", label: "Contact" },
    ],
  },
] as const;

export default function SiteFooter() {
  return (
    <footer className="bg-deep-navy text-light-on-primary border-t border-outline/20">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-section-sm border-b border-outline/20">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md items-start">
            <div className="bg-light-surface px-3 py-2 rounded-sm inline-block">
              <img src="/images/logo.png" alt="QUIK WHEELS logo" className="h-10 w-auto object-contain" />
            </div>
            <p className="font-body text-body-sm text-outline max-w-xs" data-design-text-token="body-sm">
              American trucking and transportation built on professionalism, safety, and respect for experienced drivers.
            </p>
            <p className="font-mono text-mono-sm text-accent tabular-nums" data-design-text-token="mono-sm">
              MC: 1752184 | USDOT: 4447631
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-gutter-md">
            {FOOTER_COLUMNS.map(({ heading, links }) => (
              <div key={heading} className="flex flex-col gap-gutter-sm">
                <h3 className="font-label text-label-sm text-outline uppercase tracking-wider mb-gutter-xs" data-design-text-token="label-sm">
                  {heading}
                </h3>
                {links.map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    className="font-body text-body-sm text-light-on-primary hover:text-accent transition-colors duration-state-change ease-state-change"
                  >
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-sm text-outline uppercase tracking-wider" data-design-text-token="label-sm">
              Recruiting Contact
            </h3>
            <div className="flex flex-col gap-gutter-sm">
              <a
                href="tel:7403132673"
                className="inline-flex items-center gap-gutter-sm font-mono text-mono-md text-light-on-primary hover:text-accent transition-colors duration-state-change ease-state-change tabular-nums"
              >
                <Phone className="text-accent w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>(740) 313-2673</span>
              </a>
              <a
                href="mailto:quikwheels@gmail.com"
                className="inline-flex items-center gap-gutter-sm font-body text-body-md text-light-on-primary hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                <Mail className="text-accent w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>quikwheels@gmail.com</span>
              </a>
            </div>
            <a
              href="/application"
              className="mt-gutter-xs inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-sm bg-accent text-on-accent font-label text-label-md uppercase tracking-wider hover:opacity-90 transition-colors duration-state-change ease-state-change w-fit"
            >
              APPLY NOW
            </a>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-outline" data-design-text-token="body-sm">
            © 2026 QUIK WHEELS. All rights reserved.
          </p>
          <p className="font-mono text-mono-sm text-outline tabular-nums" data-design-text-token="mono-sm">
            MC 1752184 • USDOT 4447631
          </p>
        </div>
      </div>
    </footer>
  );
}
