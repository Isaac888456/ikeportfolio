import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

import { getAdminSession } from "@/lib/auth-guard";
import { connectToDatabase } from "@/lib/mongodb";
import { ResumeFile } from "@/models/ResumeFile";
import { Profile } from "@/models/Profile";

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

const CONTENT_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

/** Serve the stored CV. `?download=1` forces a file download. */
export async function GET(request: Request) {
  await connectToDatabase();
  const doc = await ResumeFile.findOne({ key: "primary" });
  if (!doc) {
    return NextResponse.json({ error: "No CV uploaded." }, { status: 404 });
  }

  const download = new URL(request.url).searchParams.has("download");
  // Strip characters that would break the Content-Disposition header.
  const safeName = (doc.fileName as string).replace(/["\\\r\n]/g, "");

  return new NextResponse(new Uint8Array(doc.data), {
    headers: {
      "Content-Type": doc.contentType,
      "Content-Length": String(doc.data.length),
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${safeName}"`,
      "Cache-Control": "public, max-age=60, must-revalidate",
    },
  });
}

/** Upload/replace the CV (admin only). Body: multipart form with `file`. */
export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const contentType = CONTENT_TYPES[ext];
  if (!contentType) {
    return NextResponse.json(
      { error: "Only PDF, DOC, or DOCX files are accepted." },
      { status: 400 }
    );
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { error: "The file is too large. Maximum size is 10 MB." },
      { status: 400 }
    );
  }

  try {
    const data = Buffer.from(await file.arrayBuffer());

    await connectToDatabase();
    await ResumeFile.findOneAndUpdate(
      { key: "primary" },
      { $set: { fileName: file.name, contentType, size: file.size, data } },
      { upsert: true, setDefaultsOnInsert: true }
    );
    await Profile.findOneAndUpdate(
      { key: "primary" },
      {
        $set: {
          resumeUrl: "/api/resume",
          resumeFileName: file.name,
          resumeUpdatedAt: new Date(),
        },
      },
      { upsert: true, setDefaultsOnInsert: true }
    );

    revalidatePath("/resume");
    revalidatePath("/");
    revalidatePath("/admin/resume");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Resume upload failed:", error);
    return NextResponse.json(
      { error: "Could not save the file. Please try again." },
      { status: 500 }
    );
  }
}
