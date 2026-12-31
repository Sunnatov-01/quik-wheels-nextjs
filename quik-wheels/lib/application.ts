export type ApplicantRole = "company-driver" | "owner-operator";

export const ROLE_DISPLAY_NAMES: Record<ApplicantRole, string> = {
  "company-driver": "Company Driver",
  "owner-operator": "Owner-Operator",
};

export const EXPERIENCE_OPTIONS = [
  "Less than 1 year",
  "1–2 years",
  "2–5 years",
  "5+ years",
] as const;

export type ExperienceOption = (typeof EXPERIENCE_OPTIONS)[number];

export const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
] as const;

export type USState = (typeof US_STATES)[number];

export interface ApplicationPayload {
  role: ApplicantRole;
  fullName: string;
  phone: string;
  experience: string;
  state: string;
  truckType?: string;
}

export type ApplicationFieldErrors = Partial<
  Record<"fullName" | "phone" | "experience" | "state" | "truckType", string>
>;

export function validateApplicationPayload(
  input: unknown
): { valid: true; data: ApplicationPayload } | { valid: false; errors: ApplicationFieldErrors } {
  if (!input || typeof input !== "object") {
    return { valid: false, errors: { fullName: "Invalid submission." } };
  }

  const raw = input as Record<string, unknown>;
  const role: ApplicantRole =
    raw.role === "owner-operator" ? "owner-operator" : "company-driver";

  const fullName = typeof raw.fullName === "string" ? raw.fullName.trim() : "";
  const phone = typeof raw.phone === "string" ? raw.phone.trim() : "";
  const experience = typeof raw.experience === "string" ? raw.experience.trim() : "";
  const state = typeof raw.state === "string" ? raw.state.trim() : "";
  const truckType = typeof raw.truckType === "string" ? raw.truckType.trim() : "";

  const errors: ApplicationFieldErrors = {};

  if (role === "owner-operator" && truckType.length < 3) {
    errors.truckType = "Please enter your truck year and type.";
  }

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = "Please enter a valid US phone number (10 digits).";
  }

  if (!EXPERIENCE_OPTIONS.includes(experience as ExperienceOption)) {
    errors.experience = "Please select your driving experience.";
  }

  if (!US_STATES.includes(state as USState)) {
    errors.state = "Please select your home state.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      role,
      fullName,
      phone,
      experience,
      state,
      ...(role === "owner-operator" ? { truckType } : {}),
    },
  };
}
