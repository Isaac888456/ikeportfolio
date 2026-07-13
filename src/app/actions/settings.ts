"use server";

import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { SiteSettings } from "@/models/SiteSettings";
import { settingsSchema, type SettingsInput } from "@/lib/validations/admin";
import type { ActionResult } from "@/lib/action-result";

export async function updateSettings(values: SettingsInput): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };

  const parsed = settingsSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };

  try {
    await connectToDatabase();
    await SiteSettings.findOneAndUpdate(
      { key: "primary" },
      { $set: parsed.data, $setOnInsert: { key: "primary" } },
      { upsert: true, setDefaultsOnInsert: true }
    );
    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    console.error("updateSettings failed:", error);
    return { success: false, error: "Could not save settings." };
  }
}
