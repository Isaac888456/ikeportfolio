"use server";

import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { Experience } from "@/models/Experience";
import { experienceSchema, type ExperienceInput } from "@/lib/validations/admin";
import type { ActionResult } from "@/lib/action-result";

function revalidate() {
  revalidatePath("/");
  revalidatePath("/admin/experience");
}

function toDoc(data: ExperienceInput) {
  return {
    ...data,
    startDate: new Date(data.startDate),
    endDate: data.endDate ? new Date(data.endDate) : null,
  };
}

export async function createExperience(
  values: ExperienceInput
): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = experienceSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    const created = await Experience.create(toDoc(parsed.data));
    revalidate();
    return { success: true, id: created._id.toString() };
  } catch (error) {
    console.error("createExperience failed:", error);
    return { success: false, error: "Could not create experience." };
  }
}

export async function updateExperience(
  id: string,
  values: ExperienceInput
): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = experienceSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    await Experience.findByIdAndUpdate(id, toDoc(parsed.data), {
      runValidators: true,
    });
    revalidate();
    return { success: true, id };
  } catch (error) {
    console.error("updateExperience failed:", error);
    return { success: false, error: "Could not update experience." };
  }
}

export async function deleteExperience(id: string): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  try {
    await connectToDatabase();
    await Experience.findByIdAndDelete(id);
    revalidate();
    return { success: true };
  } catch (error) {
    console.error("deleteExperience failed:", error);
    return { success: false, error: "Could not delete experience." };
  }
}
