import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(120, "That name is too long"),
  email: z.string().trim().email("Enter a valid email address"),
  subject: z.string().trim().max(160, "Subject is too long").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Your message should be at least 10 characters")
    .max(5000, "Your message is too long"),
  // Honeypot — real users leave this empty; handled server-side.
  company: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
