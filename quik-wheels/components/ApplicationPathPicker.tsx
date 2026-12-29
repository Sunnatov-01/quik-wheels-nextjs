"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Circle, CircleDot } from "lucide-react";

type RolePath = "company-driver" | "owner-operator";

const ROLE_LABELS: Record<RolePath, string> = {
  "company-driver": "COMPANY DRIVER",
  "owner-operator": "OWNER-OPERATOR",
};

const PATH_OPTIONS = [
  {
    id: "path-company-driver",
    path: "company-driver" as const,
    stepLabel: "PATH 01",
    title: "Company Driver",
    description:
      "For experienced CDL drivers looking to operate company equipment with organized dispatch, direct communication, and clear safety standards.",
    requirements: "Valid CDL details, recent driving experience, and contact info.",
    cta: "APPLY AS COMPANY DRIVER",
    cardClass: "bg-light-surface border-light-primary",
    stepClass: "text-light-primary",
    iconClass: "text-light-primary",
    titleClass: "text-light-on-surface",
    bodyClass: "text-light-on-surface-variant",
    dividerClass: "border-outline-variant",
    reqTitleClass: "text-light-on-surface",
    ctaClass: "bg-light-primary text-light-on-primary",
  },
  {
    id: "path-owner-operator",
    path: "owner-operator" as const,
    stepLabel: "PATH 02",
    title: "Owner-Operator",
    description:
      "For independent truck owners ready to partner with a professional American carrier offering coordinated freight and responsive support.",
    requirements: "CDL credentials, tractor specifications, and business contact info.",
    cta: "APPLY AS OWNER-OPERATOR",
    cardClass: "bg-primary-navy text-light-on-primary border-primary-navy",
    stepClass: "text-accent",
    iconClass: "text-outline",
    titleClass: "text-light-on-primary",
    bodyClass: "text-outline",
    dividerClass: "border-outline/20",
    reqTitleClass: "text-light-on-primary",
    ctaClass: "bg-accent text-on-accent",
  },
] as const;

export default function ApplicationPathPicker({ children }: { children: ReactNode }) {
  const [selectedRole, setSelectedRole] = useState<RolePath>("company-driver");

  useEffect(() => {
    const role = new URLSearchParams(window.location.search).get("role");
    setSelectedRole(role === "owner-operator" ? "owner-operator" : "company-driver");
  }, []);

  return (
    <>
      {/* TWO LARGE SELECTION PANELS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch" role="radiogroup" aria-label="Application Path Selection">
        {PATH_OPTIONS.map((option) => {
          const isSelected = selectedRole === option.path;
          const Indicator = isSelected ? CircleDot : Circle;
          return (
            <button
              key={option.path}
              id={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              data-path={option.path}
              onClick={() => setSelectedRole(option.path)}
              className={`path-panel text-left h-full ${option.cardClass} border-2 rounded-lg p-gutter-xl md:p-section-sm flex flex-col justify-between gap-gutter-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-state-change ease-state-change${isSelected ? " ring-2 ring-accent" : ""}`}
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className={`font-mono text-mono-md ${option.stepClass} uppercase tracking-wider`} data-design-text-token="mono-md">
                    {option.stepLabel}
                  </span>
                  <Indicator className={`path-indicator ${option.iconClass} w-6 h-6 shrink-0`} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h2 className={`font-headline text-headline-lg-mobile md:text-headline-lg ${option.titleClass}`} data-design-text-token="headline-lg">
                  {option.title}
                </h2>
                <p className={`font-body text-body-md ${option.bodyClass} text-pretty`} data-design-text-token="body-md">
                  {option.description}
                </p>
                <div className={`flex flex-col gap-gutter-xs pt-gutter-sm border-t ${option.dividerClass}`}>
                  <span className={`font-label text-label-sm ${option.reqTitleClass}`} data-design-text-token="label-sm">
                    What you will need in the next steps:
                  </span>
                  <span className={`font-body text-body-sm ${option.bodyClass}`} data-design-text-token="body-sm">
                    {option.requirements}
                  </span>
                </div>
              </div>
              <div className="pt-gutter-sm">
                <span className={`inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm ${option.ctaClass} font-label text-label-lg uppercase tracking-wider`}>
                  <span data-design-text-token="label-lg">{option.cta}</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* STEP 2 PREVIEW: COMPATIBLE WITH MULTI-STEP APPLICATION FORM */}
      <section aria-labelledby="app-step-heading" className="bg-light-surface border border-outline-variant rounded-md p-gutter-xl md:p-section-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pb-gutter-lg mb-gutter-lg border-b border-outline-variant">
          <div>
            <span id="selected-role-badge" className="font-mono text-mono-sm text-accent-dark-text uppercase tracking-wider" data-design-text-token="mono-sm">
              SELECTED PATH: {ROLE_LABELS[selectedRole]}
            </span>
            <h2 id="app-step-heading" className="font-headline text-headline-md text-light-on-surface mt-gutter-xs" data-design-text-token="headline-md">
              Begin Driver Profile
            </h2>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
            Questions? Call recruiting at{" "}
            <a href="tel:7403132673" className="font-mono text-light-primary underline tabular-nums">
              (740) 313-2673
            </a>
          </p>
        </div>

        {children}
      </section>
    </>
  );
}
