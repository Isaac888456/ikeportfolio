"use server";

import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { slugify } from "@/lib/utils";
import { Project } from "@/models/Project";
import { projectSchema, type ProjectInput } from "@/lib/validations/admin";
import type { ActionResult } from "@/lib/action-result";

function revalidateProjects(slug?: string) {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  if (slug) revalidatePath(`/projects/${slug}`);
}

export async function createProject(values: ProjectInput): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };

  const parsed = projectSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };

  const data = parsed.data;
  const slug = data.slug?.trim() ? slugify(data.slug) : slugify(data.title);

  try {
    await connectToDatabase();
    const created = await Project.create({ ...data, slug });
    revalidateProjects(slug);
    return { success: true, id: created._id.toString() };
  } catch (error: unknown) {
    if ((error as { code?: number }).code === 11000) {
      return { success: false, error: "A project with that slug already exists." };
    }
    console.error("createProject failed:", error);
    return { success: false, error: "Could not create project." };
  }
}

export async function updateProject(
  id: string,
  values: ProjectInput
): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };

  const parsed = projectSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };

  const data = parsed.data;
  const slug = data.slug?.trim() ? slugify(data.slug) : slugify(data.title);

  try {
    await connectToDatabase();
    await Project.findByIdAndUpdate(id, { ...data, slug }, { runValidators: true });
    revalidateProjects(slug);
    return { success: true, id };
  } catch (error: unknown) {
    if ((error as { code?: number }).code === 11000) {
      return { success: false, error: "A project with that slug already exists." };
    }
    console.error("updateProject failed:", error);
    return { success: false, error: "Could not update project." };
  }
}

export async function setProjectPublished(
  id: string,
  published: boolean
): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };

  try {
    await connectToDatabase();
    await Project.findByIdAndUpdate(id, { published });
    revalidateProjects();
    return { success: true };
  } catch (error) {
    console.error("setProjectPublished failed:", error);
    return { success: false, error: "Could not update project." };
  }
}

export async function deleteProject(id: string): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };

  try {
    await connectToDatabase();
    await Project.findByIdAndDelete(id);
    revalidateProjects();
    return { success: true };
  } catch (error) {
    console.error("deleteProject failed:", error);
    return { success: false, error: "Could not delete project." };
  }
}
