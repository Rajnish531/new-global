import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Website Development",
  "Custom Software Development",
  "ERP Development",
  "CRM Development",
  "Mobile App Development",
  "E-commerce Development",
  "Cloud Solutions",
  "IT Support and Technical Services",
  "SEO Services",
  "Digital Marketing",
  "Something else",
] as const;

export const BUDGET_OPTIONS = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000 – $150,000",
  "$150,000+",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1–3 months",
  "3–6 months",
  "Just planning",
] as const;

export const CONTACT_METHOD_OPTIONS = ["Email", "Phone", "WhatsApp"] as const;

const trimmed = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, { message: `Please provide at least ${min} characters.` })
    .max(max, { message: `Please keep this under ${max} characters.` });

export const enquirySchema = z.object({
  fullName: trimmed(2, 160),
  email: z
    .string()
    .trim()
    .min(1, { message: "Please enter your email address." })
    .max(320)
    .email({ message: "Please enter a valid email address." }),
  company: z.string().trim().max(200).optional().default(""),
  country: z.string().trim().max(120).optional().default(""),
  phone: z
    .string()
    .trim()
    .max(60)
    .optional()
    .default("")
    .refine(
      (value) => value === "" || /^[+()\-\s\d]{6,60}$/.test(value),
      { message: "Please enter a valid phone number." },
    ),
  service: z
    .string()
    .trim()
    .min(1, { message: "Please choose the service you need." })
    .max(160),
  budget: z.string().trim().max(120).optional().default(""),
  timeline: z.string().trim().max(120).optional().default(""),
  description: trimmed(20, 5000),
  preferredContact: z.string().trim().max(40).optional().default("Email"),
  /** Honeypot — must stay empty. */
  website: z.string().max(0).optional().default(""),
  /** Minimum seconds the form was on screen. */
  startedAt: z.coerce.number().int().nonnegative().optional(),
  attachment: z
    .object({
      fileName: z.string().trim().min(1).max(255),
      contentType: z.string().trim().min(1).max(160),
      sizeBytes: z.number().int().positive().max(5 * 1024 * 1024),
      data: z.string().min(1),
    })
    .optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const consultationSchema = z.object({
  fullName: trimmed(2, 160),
  email: z
    .string()
    .trim()
    .min(1, { message: "Please enter your email address." })
    .max(320)
    .email({ message: "Please enter a valid email address." }),
  company: z.string().trim().max(200).optional().default(""),
  country: z.string().trim().max(120).optional().default(""),
  service: z
    .string()
    .trim()
    .min(1, { message: "Please choose the service you need." })
    .max(160),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Please choose a date." }),
  preferredTime: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}$/, { message: "Please choose an available time slot." })
    .max(40),
  timezone: z.string().trim().max(80).optional().default("IST (UTC+5:30)"),
  notes: z.string().trim().max(1000).optional().default(""),
  /** Honeypot — must stay empty. */
  website: z.string().max(0).optional().default(""),
  startedAt: z.coerce.number().int().nonnegative().optional(),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;

export const fieldErrors = (
  error: z.ZodError,
): Record<string, string> => {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return errors;
};
