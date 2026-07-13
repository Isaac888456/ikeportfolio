"use server";

import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { Profile } from "@/models/Profile";
import { profileSchema, type ProfileInput } from "@/lib/validations/admin";
import type { ActionResult } from "@/lib/action-result";

/** Partial update of the Profile singleton (hero/about/contact/socials). */
export async function updateProfile(values: ProfileInput): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };

  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };

  // Only set the fields that were actually provided.
  const update = Object.fromEntries(
    Object.entries(parsed.data).filter(([, v]) => v !== undefined)
  );

  try {
    await connectToDatabase();
    await Profile.findOneAndUpdate(
      { key: "primary" },
      { $set: update, $setOnInsert: { key: "primary" } },
      { upsert: true, setDefaultsOnInsert: true, runValidators: true }
    );
    revalidatePath("/");
    revalidatePath("/contact");
    revalidatePath("/resume");
    return { success: true };
  } catch (error) {
    console.error("updateProfile failed:", error);
    return { success: false, error: "Could not save changes." };
  }
}
