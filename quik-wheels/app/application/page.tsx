import type { Metadata } from "next";
import { Mail } from "lucide-react";
import ApplicationPathPicker from "@/components/ApplicationPathPicker";

export const metadata: Metadata = { title: "Driver Application — QUIK WHEELS" };

export default function Page() {
  return (
    <main className="flex-1 bg-off-white py-section-md md:py-section-lg">
      <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-section-sm">
        {/* APPLICATION INTRO & STEP INDICATOR */}
        <div className="flex flex-col gap-gutter-md max-w-2xl">
          <div className="flex items-center gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent-dark-text uppercase tracking-widest" data-design-text-token="mono-sm">
              STEP 01 OF 04 — SELECT PATH
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
              MC 1752184 | USDOT 4447631
            </span>
          </div>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance" data-design-text-token="display-md">
            Choose Your Driving Path With QUIK WHEELS.
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty" data-design-text-token="body-lg">
            Select whether you are applying as an experienced Company Driver or an independent Owner-Operator to begin your application.
          </p>
        </div>

        <ApplicationPathPicker>
          <form id="application-step-form" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg" noValidate>
            <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface">
                Full legal name
              </span>
              <input
                type="text"
                name="fullName"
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
                name="phone"
                required
                inputMode="tel"
                placeholder="(740) 555-0199"
                className="w-full px-gutter-md py-2.5 rounded-sm border border-outline bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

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
                  name="email"
                  required
                  inputMode="email"
                  placeholder="driver@domain.com"
                  className="w-full pl-10 pr-gutter-md py-2.5 rounded-sm border border-outline bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>
            </label>

            <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface">
                CDL class &amp; state
              </span>
              <input
                type="text"
                name="cdl"
                required
                placeholder="e.g., Class A — OH"
                className="w-full px-gutter-md py-2.5 rounded-sm border border-outline bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm">
              <span className="font-body text-body-sm text-light-on-surface-variant text-balance" data-design-text-token="body-sm">
                Next step: Driving experience &amp; equipment details.
              </span>
              <button
                type="submit"
                data-component-id="button-with-icon"
                data-component-type="button"
                data-component-variant="with-icon"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md md:px-gutter-xl py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-normal md:tracking-wider hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span data-design-text-token="label-lg">CONTINUE APPLICATION</span>
              </button>
            </div>
          </form>
        </ApplicationPathPicker>
      </div>
    </main>
  );
}
