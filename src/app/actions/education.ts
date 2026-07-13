"use server";

import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { Education } from "@/models/Education";
import { Certification } from "@/models/Certification";
import {
  educationSchema,
  certificationSchema,
  type EducationInput,
  type CertificationInput,
} from "@/lib/validations/admin";
import type { ActionResult } from "@/lib/action-result";

function revalidate() {
  revalidatePath("/");
  revalidatePath("/admin/education");
}

// --- Education -------------------------------------------------------------

function toEducationDoc(data: EducationInput) {
  return {
    ...data,
    startDate: new Date(data.startDate),
    endDate: data.endDate ? new Date(data.endDate) : null,
  };
}

export async function createEducation(
  values: EducationInput
): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = educationSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    const created = await Education.create(toEducationDoc(parsed.data));
    revalidate();
    return { success: true, id: created._id.toString() };
  } catch (error) {
    console.error("createEducation failed:", error);
    return { success: false, error: "Could not create education entry." };
  }
}

export async function updateEducation(
  id: string,
  values: EducationInput
): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = educationSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    await Education.findByIdAndUpdate(id, toEducationDoc(parsed.data), {
      runValidators: true,
    });
    revalidate();
    return { success: true, id };
  } catch (error) {
    console.error("updateEducation failed:", error);
    return { success: false, error: "Could not update education entry." };
  }
}

export async function deleteEducation(id: string): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  try {
    await connectToDatabase();
    await Education.findByIdAndDelete(id);
    revalidate();
    return { success: true };
  } catch (error) {
    console.error("deleteEducation failed:", error);
    return { success: false, error: "Could not delete education entry." };
  }
}

// --- Certifications ----------------------------------------------------------

function toCertificationDoc(data: CertificationInput) {
  return { ...data, issueDate: new Date(data.issueDate) };
}

export async function createCertification(
  values: CertificationInput
): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = certificationSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    const created = await Certification.create(toCertificationDoc(parsed.data));
    revalidate();
    return { success: true, id: created._id.toString() };
  } catch (error) {
    console.error("createCertification failed:", error);
    return { success: false, error: "Could not create certification." };
  }
}

export async function updateCertification(
  id: string,
  values: CertificationInput
): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  const parsed = certificationSchema.safeParse(values);
  if (!parsed.success) return { success: false, error: "Please check the form." };
  try {
    await connectToDatabase();
    await Certification.findByIdAndUpdate(id, toCertificationDoc(parsed.data), {
      runValidators: true,
    });
    revalidate();
    return { success: true, id };
  } catch (error) {
    console.error("updateCertification failed:", error);
    return { success: false, error: "Could not update certification." };
  }
}

export async function deleteCertification(id: string): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  try {
    await connectToDatabase();
    await Certification.findByIdAndDelete(id);
    revalidate();
    return { success: true };
  } catch (error) {
    console.error("deleteCertification failed:", error);
    return { success: false, error: "Could not delete certification." };
  }
}
