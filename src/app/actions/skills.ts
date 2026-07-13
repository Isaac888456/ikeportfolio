"use server";

import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { Skill } from "@/models/Skill";
import { skillSchema, type SkillInput } from "@/lib/validations/admin";
import type { ActionResult } from "@/lib/action-result";

function revalidate() {
  revalidatePath("/");
  revalidatePath("/admin/skills");
}

export async function createSkill(values: SkillInput): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = skillSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    const created = await Skill.create(parsed.data);
    revalidate();
    return { success: true, id: created._id.toString() };
  } catch (error) {
    console.error("createSkill failed:", error);
    return { success: false, error: "Could not create skill." };
  }
}

export async function updateSkill(id: string, values: SkillInput): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = skillSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    await Skill.findByIdAndUpdate(id, parsed.data, { runValidators: true });
    revalidate();
    return { success: true, id };
  } catch (error) {
    console.error("updateSkill failed:", error);
    return { success: false, error: "Could not update skill." };
  }
}

export async function deleteSkill(id: string): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  try {
    await connectToDatabase();
    await Skill.findByIdAndDelete(id);
    revalidate();
    return { success: true };
  } catch (error) {
    console.error("deleteSkill failed:", error);
    return { success: false, error: "Could not delete skill." };
  }
}
