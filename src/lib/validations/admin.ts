import { z } from "zod";

const urlOrEmpty = z.string().trim().url().or(z.literal("")).default("");

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(160),
  slug: z.string().trim().optional(),
  summary: z.string().trim().min(10, "Add a short summary").max(320),
  content: z.string().default(""),
  coverImage: urlOrEmpty,
  images: z.array(z.string().url()).default([]),
  category: z.string().trim().min(1, "Category is required"),
  tags: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  liveUrl: urlOrEmpty,
  repoUrl: urlOrEmpty,
  seoTitle: z.string().trim().max(70).optional().default(""),
  seoDescription: z.string().trim().max(180).optional().default(""),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  order: z.number().int().default(0),
});
export type ProjectInput = z.infer<typeof projectSchema>;

export const skillSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  category: z.string().trim().min(1, "Category is required"),
  level: z.number().int().min(0).max(100).default(80),
  order: z.number().int().default(0),
});
export type SkillInput = z.infer<typeof skillSchema>;

export const serviceSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim().min(1, "Description is required"),
  icon: z.string().trim().default("Sparkles"),
  order: z.number().int().default(0),
});
export type ServiceInput = z.infer<typeof serviceSchema>;

export const testimonialSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  role: z.string().trim().default(""),
  company: z.string().trim().default(""),
  quote: z.string().trim().min(5, "Add the testimonial text").max(1000),
  avatarUrl: urlOrEmpty,
  published: z.boolean().default(true),
  order: z.number().int().default(0),
});
export type TestimonialInput = z.infer<typeof testimonialSchema>;

// Dates arrive from <input type="month"|"date"> as strings; empty end date
// means "Present".
const dateString = z
  .string()
  .trim()
  .min(1, "Date is required")
  .refine((v) => !Number.isNaN(Date.parse(v)), "Enter a valid date");
const optionalDateString = z
  .string()
  .trim()
  .refine((v) => v === "" || !Number.isNaN(Date.parse(v)), "Enter a valid date")
  .default("");

const endAfterStart = (d: { startDate: string; endDate: string }) =>
  !d.endDate || Date.parse(d.endDate) >= Date.parse(d.startDate);

export const experienceSchema = z
  .object({
    role: z.string().trim().min(1, "Role is required"),
    company: z.string().trim().min(1, "Company is required"),
    location: z.string().trim().default(""),
    startDate: dateString,
    endDate: optionalDateString,
    description: z.string().trim().default(""),
    highlights: z.array(z.string().trim().min(1)).default([]),
    order: z.number().int().default(0),
  })
  .refine(endAfterStart, {
    message: "End date can't be before the start date",
    path: ["endDate"],
  });
export type ExperienceInput = z.infer<typeof experienceSchema>;

export const educationSchema = z
  .object({
    institution: z.string().trim().min(1, "Institution is required"),
    degree: z.string().trim().min(1, "Degree is required"),
    field: z.string().trim().default(""),
    startDate: dateString,
    endDate: optionalDateString,
    description: z.string().trim().default(""),
    order: z.number().int().default(0),
  })
  .refine(endAfterStart, {
    message: "End date can't be before the start date",
    path: ["endDate"],
  });
export type EducationInput = z.infer<typeof educationSchema>;

export const certificationSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  issuer: z.string().trim().min(1, "Issuer is required"),
  issueDate: dateString,
  credentialUrl: urlOrEmpty,
  order: z.number().int().default(0),
});
export type CertificationInput = z.infer<typeof certificationSchema>;

export const technologySchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  category: z.string().trim().min(1, "Category is required"),
  order: z.number().int().default(0),
});
export type TechnologyInput = z.infer<typeof technologySchema>;

// Profile is edited in sections; every field is optional so each editor can
// send a partial update.
export const profileSchema = z.object({
  fullName: z.string().trim().optional(),
  role: z.string().trim().optional(),
  tagline: z.string().optional(),
  bio: z.array(z.string()).optional(),
  heroBadge: z.string().optional(),
  heroHeadline: z.string().optional(),
  heroHighlight: z.string().optional(),
  heroSubheading: z.string().optional(),
  location: z.string().optional(),
  email: z.string().email().or(z.literal("")).optional(),
  phone: z.string().optional(),
  avatarUrl: urlOrEmpty.optional(),
  yearsExperience: z.number().int().min(0).optional(),
  availableForWork: z.boolean().optional(),
  socials: z
    .object({
      github: urlOrEmpty,
      linkedin: urlOrEmpty,
      twitter: urlOrEmpty,
      whatsapp: z.string().trim().default(""),
    })
    .optional(),
});
export type ProfileInput = z.infer<typeof profileSchema>;

export const settingsSchema = z.object({
  siteTitle: z.string().trim().min(1).default("INKG Portfolio"),
  siteDescription: z.string().default(""),
  keywords: z.array(z.string()).default([]),
  ogImage: urlOrEmpty,
  footerText: z.string().default(""),
  maintenanceMode: z.boolean().default(false),
});
export type SettingsInput = z.infer<typeof settingsSchema>;
