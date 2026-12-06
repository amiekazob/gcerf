import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name").max(120),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Please add a short subject").max(160),
  message: z.string().min(10, "Please describe your message in at least 10 characters").max(3000),
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export type ContactResult = { status: "success" } | { status: "error"; message: string };
