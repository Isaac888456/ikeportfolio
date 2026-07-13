"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { Profile } from "@/models/Profile";
import { ResumeFile } from "@/models/ResumeFile";
import type { ActionResult } from "@/lib/action-result";

const resumeSchema = z.object({
  resumeUrl: z.string().trim().url("Enter a valid URL"),
  resumeFileName: z.string().trim().max(200).default(""),
});

function revalidate() {
  revalidatePath("/resume");
  revalidatePath("/");
  revalidatePath("/admin/resume");
}

/** Point the CV at an external link (uploads go through /api/resume). */
export async function saveResume(values: {
  resumeUrl: string;
  resumeFileName?: string;
}): Promise<ActionResult> {
  if (!(await getAdminSession())) {
    return { success: false, error: "Not authorized." };
  }

  const parsed = resumeSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Enter a valid file URL." };
  }

  try {
    await connectToDatabase();
    // An external link replaces any file stored in the database.
    await ResumeFile.deleteOne({ key: "primary" });
    await Profile.findOneAndUpdate(
      { key: "primary" },
      {
        $set: {
          resumeUrl: parsed.data.resumeUrl,
          resumeFileName: parsed.data.resumeFileName,
          resumeUpdatedAt: new Date(),
        },
      },
      { upsert: true, setDefaultsOnInsert: true }
    );

    revalidate();
    return { success: true };
  } catch (error) {
    console.error("saveResume failed:", error);
    return { success: false, error: "Could not save. Please try again." };
  }
}

/** Remove the CV so the public page shows the "not available" state. */
export async function removeResume(): Promise<ActionResult> {
  if (!(await getAdminSession())) {
    return { success: false, error: "Not authorized." };
  }

  try {
    await connectToDatabase();
    await ResumeFile.deleteOne({ key: "primary" });
    await Profile.findOneAndUpdate(
      { key: "primary" },
      { $set: { resumeUrl: "", resumeFileName: "", resumeUpdatedAt: null } }
    );

    revalidate();
    return { success: true };
  } catch (error) {
    console.error("removeResume failed:", error);
    return { success: false, error: "Could not remove the CV. Please try again." };
  }
}
