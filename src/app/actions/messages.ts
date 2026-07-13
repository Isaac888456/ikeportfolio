"use server";

import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { Message } from "@/models/Message";
import type { ActionResult } from "@/lib/action-result";

export async function setMessageRead(id: string, read: boolean): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  try {
    await connectToDatabase();
    await Message.findByIdAndUpdate(id, { read });
    revalidatePath("/admin/messages");
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("setMessageRead failed:", error);
    return { success: false, error: "Could not update message." };
  }
}

export async function deleteMessage(id: string): Promise<ActionResult> {
  if (!(await getAdminSession())) return { success: false, error: "Not authorized." };
  try {
    await connectToDatabase();
    await Message.findByIdAndDelete(id);
    revalidatePath("/admin/messages");
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("deleteMessage failed:", error);
    return { success: false, error: "Could not delete message." };
  }
}
