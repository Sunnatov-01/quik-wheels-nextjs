import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";

export const metadata: Metadata = { title: "Contact — QUIK WHEELS Recruiting & Operations" };

export default function Page() {
  return (
    <main className="flex-1 bg-off-white py-section-md md:py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* LEFT: DIRECT CONTACT & COMPANY IDENTIFIERS */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <p className="font-mono text-mono-md text-accent-dark-text uppercase tracking-widest tabular-nums" data-design-text-token="mono-md">
              DIRECT RECRUITING &amp; CARRIER CONTACT
            </p>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance" data-design-text-token="display-md">
              Connect With QUIK WHEELS.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty" data-design-text-token="body-lg">
              Reach our recruiting and operations team directly by phone, email, or message.
            </p>
          </div>

          <div className="bg-primary-navy text-light-on-primary rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-outline/20">
              <span className="font-label text-label-sm text-outline uppercase tracking-wider" data-design-text-token="label-sm">
                Phone
              </span>
              <a
                href="tel:7403132673"
                className="inline-flex items-center gap-gutter-sm font-mono text-headline-md text-light-on-primary hover:text-accent transition-colors duration-state-change ease-state-change tabular-nums"
              >
                <Phone className="text-accent w-6 h-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>(740) 313-2673</span>
              </a>
            </div>
            <div className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-outline/20">
              <span className="font-label text-label-sm text-outline uppercase tracking-wider" data-design-text-token="label-sm">
                Email
              </span>
              <a
                href="mailto:quikwheels@gmail.com"
                className="inline-flex items-center gap-gutter-sm font-body text-title-lg text-light-on-primary hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                <Mail className="text-accent w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>quikwheels@gmail.com</span>
              </a>
            </div>
            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-outline uppercase tracking-wider" data-design-text-token="label-sm">
                  MC Number
                </span>
                <span className="font-mono text-mono-md text-accent tabular-nums" data-design-text-token="mono-md">
                  1752184
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-outline uppercase tracking-wider" data-design-text-token="label-sm">
                  USDOT Number
                </span>
                <span className="font-mono text-mono-md text-accent tabular-nums" data-design-text-token="mono-md">
                  4447631
                </span>
              </div>
            </div>
          </div>

          <div className="bg-light-surface border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
              Ready to Apply Now?
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              If you are ready to submit your driving background for Company Driver or Owner-Operator consideration, go straight to our application.
            </p>
            <a
              href="/application"
              className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-colors duration-state-change ease-state-change w-fit"
            >
              <span data-design-text-token="label-lg">START YOUR APPLICATION</span>
            </a>
          </div>
        </div>

        {/* RIGHT: CONTACT FORM */}
        <div className="lg:col-span-7 bg-light-surface border border-outline-variant rounded-md p-gutter-xl md:p-section-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-xs" data-design-text-token="headline-lg">
            Send a Message
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-xl" data-design-text-token="body-md">
            Ask about Company Driver or Owner-Operator opportunities, operations, or general carrier inquiries.
          </p>
          <form className="flex flex-col gap-gutter-lg" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-gutter-xs">
                <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface">
                  Full name
                </span>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-outline bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>
              <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-gutter-xs">
                <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface">
                  Phone number
                </span>
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  placeholder="(740) 555-0199"
                  className="w-full px-gutter-md py-2.5 rounded-sm border border-outline bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>
            </div>

            <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface">
                Email address
              </span>
              <div className="relative flex items-center">
                <Mail
                  aria-hidden="true"
                  className="absolute left-3 text-light-on-surface-variant w-5 h-5 shrink-0 pointer-events-none"
                  strokeWidth={1.75}
                />
                <input
                  type="email"
                  required
                  inputMode="email"
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-gutter-md py-2.5 rounded-sm border border-outline bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface">
                Inquiry topic
              </span>
              <select className="w-full px-gutter-md py-2.5 rounded-sm border border-outline bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary">
                <option value="company-driver">Company Driver Opportunity</option>
                <option value="owner-operator">Owner-Operator Opportunity</option>
                <option value="operations">Operations &amp; Dispatch</option>
                <option value="general">General Inquiry</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface">
                Message
              </span>
              <textarea
                rows={5}
                required
                placeholder="Share your questions or driving background..."
                className="w-full px-gutter-md py-2.5 rounded-sm border border-outline bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="pt-gutter-xs">
              <button
                type="submit"
                data-component-id="button-secondary"
                data-component-type="button"
                data-component-variant="secondary"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span data-design-text-token="label-lg">SEND MESSAGE</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
