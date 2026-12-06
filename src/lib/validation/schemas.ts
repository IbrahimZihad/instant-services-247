import { z } from "zod";

const UK_PHONE_REGEX = /^[+()\d\s-]{7,25}$/;
const hasEnoughDigits = (value: string) =>
  value.replace(/\D/g, "").length >= 7 &&
  value.replace(/\D/g, "").length <= 15;

const optionalEmail = z
  .union([z.literal(""), z.string().trim().email().max(190)])
  .optional()
  .transform((value) => (value ? value : undefined));

const optionalServiceSlug = z
  .union([
    z.literal(""),
    z
      .string()
      .trim()
      .max(160)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Please choose a service"),
  ])
  .optional()
  .transform((value) => (value ? value : undefined));

const honeypot = z.string().max(200).optional().default("");
const formToken = z.string().min(10).max(512);
const privacy = z.literal(true, {
  errorMap: () => ({ message: "Please accept the privacy notice" }),
});

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .max(25)
    .regex(UK_PHONE_REGEX, "Please enter a valid phone number")
    .refine(hasEnoughDigits, "Please enter a valid phone number"),
  email: optionalEmail,
  postcodeOrArea: z
    .string()
    .trim()
    .min(2, "Please enter your postcode or area")
    .max(80),
  serviceSlug: optionalServiceSlug,
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more about the problem")
    .max(2000),
  privacyAccepted: privacy,
  companyWebsite: honeypot,
  formToken,
  turnstileToken: z.string().max(2048).optional().default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const reviewSchema = z.object({
  authorName: z.string().trim().min(2, "Please enter your name").max(60),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z
    .string()
    .trim()
    .min(15, "Please write at least 15 characters")
    .max(1200),
  privacyAccepted: privacy,
  companyWebsite: honeypot,
  formToken,
  turnstileToken: z.string().max(2048).optional().default(""),
});

export type ReviewInput = z.infer<typeof reviewSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email().max(190),
  password: z.string().min(8).max(200),
  csrfToken: z.string().min(10).max(256),
  nextPath: z.string().max(300).optional(),
});

export const inquiryStatusSchema = z.enum([
  "new",
  "contacted",
  "scheduled",
  "closed",
]);

export const inquiryUpdateSchema = z
  .object({
    id: z.coerce.number().int().positive(),
    action: z.enum(["status", "notes", "anonymize"]).default("status"),
    status: inquiryStatusSchema.optional(),
    adminNotes: z.string().max(4000).nullable().optional(),
  })
  .superRefine((value, ctx) => {
    if (value.action === "status" && !value.status) {
      ctx.addIssue({ code: "custom", message: "Status is required" });
    }
    if (value.action === "notes" && value.adminNotes === undefined) {
      ctx.addIssue({ code: "custom", message: "Notes are required" });
    }
  });

export const idSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const serviceInputSchema = z.object({
  title: z.string().trim().min(3).max(160),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(140)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase kebab-case slug"),
  category: z.enum(["emergency", "standard"]),
  shortSummary: z.string().trim().min(20).max(400),
  description: z.string().trim().min(50).max(20000),
  metaTitle: z.string().trim().min(10).max(120),
  metaDescription: z.string().trim().min(50).max(200),
  imageUrl: z
    .string()
    .trim()
    .max(255)
    .refine(
      (value) => /^\/images\/[a-z0-9][a-z0-9.-]*\.(?:png|jpe?g|webp|avif)$/i.test(value),
      "Use a local /images/ path with a png, jpg, webp or avif extension",
    ),
  isActive: z.coerce.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const serviceUpdateSchema = serviceInputSchema.partial().extend({
  id: z.coerce.number().int().positive(),
});

export const reviewUpdateSchema = z.object({
  id: z.coerce.number().int().positive(),
  isApproved: z.coerce.boolean(),
});

export const settingsSchema = z.object({
  brandName: z.string().trim().min(2).max(120),
  legalName: z.string().trim().min(2).max(160),
  phonePrimary: z.string().trim().regex(UK_PHONE_REGEX).max(40),
  phoneSecondary: z
    .union([z.literal(""), z.string().trim().regex(UK_PHONE_REGEX).max(40)])
    .transform((value) => value || ""),
  whatsappNumber: z.string().trim().regex(/^\+?\d[\d\s-]{6,20}$/).max(40),
  email: z.string().trim().email().max(190),
  addressLine: z.string().trim().min(10).max(255),
  serviceAreas: z
    .array(z.string().trim().min(2).max(80))
    .min(1)
    .max(20),
});

export const inquiryListQuerySchema = z.object({
  status: inquiryStatusSchema.optional(),
  q: z.string().trim().max(80).optional(),
});
