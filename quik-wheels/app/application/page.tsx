import type { Metadata } from "next";
import ApplicationForm from "@/components/ApplicationForm";
import ApplicationOffers from "@/components/ApplicationOffers";

export const metadata: Metadata = { title: "Driver Application — QUIK WHEELS" };

export default function Page() {
  return (
    <main className="flex-1 bg-off-white py-section-sm md:py-gutter-xl">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
        <header className="flex flex-col gap-gutter-xs max-w-2xl">
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance" data-design-text-token="display-md">
            Quick 1-Minute Driver Application
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty" data-design-text-token="body-lg">
            Fast, no-hassle application. Get on the road with Quik Wheels.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5">
            <ApplicationForm />
          </div>
          <div className="lg:col-span-7">
            <ApplicationOffers />
          </div>
        </div>
      </div>
    </main>
  );
}
