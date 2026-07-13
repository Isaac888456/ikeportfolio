"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { Message } from "@/models/Message";
import { contactSchema, type ContactInput } from "@/lib/validations/contact";

export interface ContactActionResult {
  success: boolean;
  error?: string;
}

export async function sendContactMessage(
  values: ContactInput
): Promise<ContactActionResult> {
  // Honeypot filled => almost certainly a bot. Pretend success, save nothing.
  if (values.company) {
    return { success: true };
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form and try again." };
  }

  const { name, email, subject, message } = parsed.data;

  try {
    await connectToDatabase();
    await Message.create({ name, email, subject: subject ?? "", message });
    return { success: true };
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return {
      success: false,
      error: "Something went wrong sending your message. Please try again.",
    };
  }
}
