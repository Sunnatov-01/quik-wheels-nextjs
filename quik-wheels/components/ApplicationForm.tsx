"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  EXPERIENCE_OPTIONS,
  ROLE_DISPLAY_NAMES,
  US_STATES,
  validateApplicationPayload,
  type ApplicantRole,
  type ApplicationFieldErrors,
} from "@/lib/application";

const INPUT_BASE_CLASS =
  "w-full px-3.5 py-2.5 rounded-sm border bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-1 transition-colors duration-state-change ease-state-change";

function inputBorderClass(hasError?: string) {
  return hasError
    ? "border-error focus:border-error focus:ring-error"
    : "border-outline focus:border-light-primary focus:ring-light-primary";
}

export default function ApplicationForm() {
  const [role, setRole] = useState<ApplicantRole>("company-driver");
  const [truckType, setTruckType] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [experience, setExperience] = useState("");
  const [state, setState] = useState("");

  const [errors, setErrors] = useState<ApplicationFieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRole, setSubmittedRole] = useState<ApplicantRole | null>(null);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("role");
    if (param === "owner-operator") {
      setRole("owner-operator");
    }
  }, []);

  const handleRoleChange = (nextRole: ApplicantRole) => {
    setRole(nextRole);
    setServerError(null);
    if (nextRole === "company-driver") {
      setErrors((prev) => {
        const { truckType: _removed, ...rest } = prev;
        return rest;
      });
    }
  };

  const clearFieldError = (field: keyof ApplicationFieldErrors) => {
    if (!errors[field]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const payload = {
      role,
      fullName,
      phone,
      experience,
      state,
      ...(role === "owner-operator" ? { truckType } : {}),
    };

    const validation = validateApplicationPayload(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const body = (await res.json()) as {
        ok?: boolean;
        error?: string;
        errors?: ApplicationFieldErrors;
      };

      if (!res.ok || !body.ok) {
        if (body.errors) setErrors(body.errors);
        setServerError(body.error ?? "Unable to submit application. Please try again.");
        return;
      }

      setSubmittedRole(role);
    } catch {
      setServerError("Network error. Please check your connection or call (740) 313-2673.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setTruckType("");
    setFullName("");
    setPhone("");
    setExperience("");
    setState("");
    setErrors({});
    setServerError(null);
    setSubmittedRole(null);
  };

  if (submittedRole) {
    return (
      <div className="bg-light-surface border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
        <div className="w-11 h-11 rounded-full bg-success/10 text-success flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-success uppercase tracking-wider">
            Application Received
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Thank You, {fullName.trim()}.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Your <strong className="font-semibold text-light-on-surface">{ROLE_DISPLAY_NAMES[submittedRole]}</strong> application has been submitted directly to our Recruiting Team. A recruiter will reach out to you shortly at{" "}
            <span className="font-mono text-light-on-surface tabular-nums">{phone.trim()}</span>.
          </p>
        </div>
        <div className="pt-gutter-sm border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Need immediate help? Call{" "}
            <a href="tel:7403132673" className="font-mono text-light-primary underline tabular-nums">
              (740) 313-2673
            </a>
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="font-label text-label-md text-light-primary hover:text-accent-dark-text underline cursor-pointer"
          >
            Submit another application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light-surface border border-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
      {/* Segmented Tab Switch */}
      <div
        role="tablist"
        aria-label="Driver Type"
        className="grid grid-cols-2 p-1 rounded-md bg-light-surface-container border border-outline-variant gap-1"
      >
        {(["company-driver", "owner-operator"] as const).map((tabRole) => {
          const isActive = role === tabRole;
          return (
            <button
              key={tabRole}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleRoleChange(tabRole)}
              className={`py-2 px-3 rounded-sm font-label text-label-md transition-all duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isActive
                  ? "bg-light-primary text-light-on-primary shadow-sm"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              {ROLE_DISPLAY_NAMES[tabRole]}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
        {role === "owner-operator" && (
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">
              Truck Type (Year &amp; Type) <span className="text-error">*</span>
            </span>
            <input
              type="text"
              name="truckType"
              required
              value={truckType}
              onChange={(e) => {
                setTruckType(e.target.value);
                clearFieldError("truckType");
              }}
              placeholder="e.g., 2022 Freightliner Cascadia"
              aria-invalid={Boolean(errors.truckType)}
              className={`${INPUT_BASE_CLASS} ${inputBorderClass(errors.truckType)}`}
            />
            {errors.truckType && (
              <span className="font-body text-body-sm text-error" role="alert">
                {errors.truckType}
              </span>
            )}
          </label>
        )}

        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-light-on-surface">
            Full Name <span className="text-error">*</span>
          </span>
          <input
            type="text"
            name="fullName"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError("fullName");
            }}
            placeholder="Enter your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={`${INPUT_BASE_CLASS} ${inputBorderClass(errors.fullName)}`}
          />
          {errors.fullName && (
            <span className="font-body text-body-sm text-error" role="alert">
              {errors.fullName}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-light-on-surface">
            Phone Number <span className="text-error">*</span>
          </span>
          <input
            type="tel"
            name="phone"
            required
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError("phone");
            }}
            placeholder="(740) 555-0199"
            aria-invalid={Boolean(errors.phone)}
            className={`${INPUT_BASE_CLASS} ${inputBorderClass(errors.phone)}`}
          />
          {errors.phone && (
            <span className="font-body text-body-sm text-error" role="alert">
              {errors.phone}
            </span>
          )}
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">
              Driving Experience <span className="text-error">*</span>
            </span>
            <select
              name="experience"
              required
              value={experience}
              onChange={(e) => {
                setExperience(e.target.value);
                clearFieldError("experience");
              }}
              aria-invalid={Boolean(errors.experience)}
              className={`${INPUT_BASE_CLASS} ${inputBorderClass(errors.experience)}`}
            >
              <option value="" disabled>
                Select experience
              </option>
              {EXPERIENCE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.experience && (
              <span className="font-body text-body-sm text-error" role="alert">
                {errors.experience}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">
              Home State <span className="text-error">*</span>
            </span>
            <select
              name="state"
              required
              value={state}
              onChange={(e) => {
                setState(e.target.value);
                clearFieldError("state");
              }}
              aria-invalid={Boolean(errors.state)}
              className={`${INPUT_BASE_CLASS} ${inputBorderClass(errors.state)}`}
            >
              <option value="" disabled>
                Select state
              </option>
              {US_STATES.map((usState) => (
                <option key={usState} value={usState}>
                  {usState}
                </option>
              ))}
            </select>
            {errors.state && (
              <span className="font-body text-body-sm text-error" role="alert">
                {errors.state}
              </span>
            )}
          </label>
        </div>

        {serverError && (
          <div className="flex items-start gap-2 p-3 rounded-sm bg-error/10 border border-error/30 text-error font-body text-body-sm" role="alert">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <div className="pt-gutter-xs flex flex-col gap-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>SUBMITTING...</span>
              </>
            ) : (
              <>
                <span>SUBMIT APPLICATION</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </>
            )}
          </button>
          <p className="text-center font-body text-body-sm text-light-on-surface-variant">
            Submitted directly to our Recruiting Team
          </p>
        </div>
      </form>
    </div>
  );
}
