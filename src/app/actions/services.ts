"use server";

import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { Service } from "@/models/Service";
import { serviceSchema, type ServiceInput } from "@/lib/validations/admin";
import type { ActionResult } from "@/lib/action-result";

function revalidate() {
  revalidatePath("/");
  revalidatePath("/admin/services");
}

export async function createService(values: ServiceInput): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = serviceSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    const created = await Service.create(parsed.data);
    revalidate();
    return { success: true, id: created._id.toString() };
  } catch (error) {
    console.error("createService failed:", error);
    return { success: false, error: "Could not create service." };
  }
}

export async function updateService(id: string, values: ServiceInput): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = serviceSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    await Service.findByIdAndUpdate(id, parsed.data, { runValidators: true });
    revalidate();
    return { success: true, id };
  } catch (error) {
    console.error("updateService failed:", error);
    return { success: false, error: "Could not update service." };
  }
}

export async function deleteService(id: string): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  try {
    await connectToDatabase();
    await Service.findByIdAndDelete(id);
    revalidate();
    return { success: true };
  } catch (error) {
    console.error("deleteService failed:", error);
    return { success: false, error: "Could not delete service." };
  }
}
