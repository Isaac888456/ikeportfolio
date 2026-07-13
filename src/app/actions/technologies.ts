"use server";

import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { Technology } from "@/models/Technology";
import { technologySchema, type TechnologyInput } from "@/lib/validations/admin";
import type { ActionResult } from "@/lib/action-result";

function revalidate() {
  revalidatePath("/");
  revalidatePath("/admin/technologies");
}

export async function createTechnology(
  values: TechnologyInput
): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = technologySchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    const created = await Technology.create(parsed.data);
    revalidate();
    return { success: true, id: created._id.toString() };
  } catch (error) {
    console.error("createTechnology failed:", error);
    return { success: false, error: "Could not create technology." };
  }
}

export async function updateTechnology(
  id: string,
  values: TechnologyInput
): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = technologySchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    await Technology.findByIdAndUpdate(id, parsed.data, { runValidators: true });
    revalidate();
    return { success: true, id };
  } catch (error) {
    console.error("updateTechnology failed:", error);
    return { success: false, error: "Could not update technology." };
  }
}

export async function deleteTechnology(id: string): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  try {
    await connectToDatabase();
    await Technology.findByIdAndDelete(id);
    revalidate();
    return { success: true };
  } catch (error) {
    console.error("deleteTechnology failed:", error);
    return { success: false, error: "Could not delete technology." };
  }
}
