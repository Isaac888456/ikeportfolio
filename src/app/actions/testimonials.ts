"use server";

import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { Testimonial } from "@/models/Testimonial";
import { testimonialSchema, type TestimonialInput } from "@/lib/validations/admin";
import type { ActionResult } from "@/lib/action-result";

function revalidate() {
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
}

export async function createTestimonial(values: TestimonialInput): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = testimonialSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    const created = await Testimonial.create(parsed.data);
    revalidate();
    return { success: true, id: created._id.toString() };
  } catch (error) {
    console.error("createTestimonial failed:", error);
    return { success: false, error: "Could not create testimonial." };
  }
}

export async function updateTestimonial(id: string, values: TestimonialInput): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = testimonialSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    await Testimonial.findByIdAndUpdate(id, parsed.data, { runValidators: true });
    revalidate();
    return { success: true, id };
  } catch (error) {
    console.error("updateTestimonial failed:", error);
    return { success: false, error: "Could not update testimonial." };
  }
}

export async function deleteTestimonial(id: string): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  try {
    await connectToDatabase();
    await Testimonial.findByIdAndDelete(id);
    revalidate();
    return { success: true };
  } catch (error) {
    console.error("deleteTestimonial failed:", error);
    return { success: false, error: "Could not delete testimonial." };
  }
}
