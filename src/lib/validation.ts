import { z } from "zod";
import { serviceCategories } from "../../content/services.js";

const validSlugs = serviceCategories.map((s) => s.slug);

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  company: z
    .string()
    .trim()
    .max(160, "Company name must be 160 characters or fewer.")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid contact phone number.")
    .max(40, "Phone number must be 40 characters or fewer.")
    .regex(/^[+\d\s().-]+$/, "Phone number may only contain digits, spaces, +, -, and parentheses."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  service: z
    .string()
    .trim()
    .refine((val) => validSlugs.includes(val) || val === "general-inquiry", {
      message: "Please select a valid service division.",
    }),
  message: z
    .string()
    .trim()
    .min(10, "Please describe your project requirements (at least 10 characters).")
    .max(4000, "Message must be 4,000 characters or fewer."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
