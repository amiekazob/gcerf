"use server";

import { contactSchema, type ContactResult } from "@/lib/contact";

export async function submitContactForm(formData: FormData): Promise<ContactResult> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    website: formData.get("website"),
  };

  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Invalid submission" };
  }

  if (parsed.data.website) {
    return { status: "success" };
  }

  return { status: "success" };
}
