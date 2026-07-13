import { NextResponse } from "next/server";

import { getAdminSession } from "@/lib/auth-guard";
import {
  getCloudinaryConfig,
  isCloudinaryConfigured,
  signUploadParams,
} from "@/lib/cloudinary";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { configured: false, error: "Cloudinary is not configured." },
      { status: 200 }
    );
  }

  const { folder = "inkg-portfolio", useFilename = false } = (await request
    .json()
    .catch(() => ({}))) as { folder?: string; useFilename?: boolean };

  const { cloudName, apiKey } = getCloudinaryConfig();
  const timestamp = Math.round(Date.now() / 1000);

  // Documents (CV uploads) keep their original filename so the delivered
  // URL ends in .pdf/.docx and downloads with a sensible name.
  const params: Record<string, string | number> = { folder, timestamp };
  if (useFilename) {
    params.use_filename = "true";
    params.unique_filename = "true";
  }
  const signature = signUploadParams(params);

  return NextResponse.json({
    configured: true,
    cloudName,
    apiKey,
    timestamp,
    folder,
    useFilename: Boolean(useFilename),
    signature,
  });
}
