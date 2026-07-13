import "server-only";

import { cache } from "react";

import { connectToDatabase } from "@/lib/mongodb";
import { serialize } from "@/lib/utils";
import { SiteSettings } from "@/models/SiteSettings";

export interface SettingsData {
  _id: string;
  siteTitle: string;
  siteDescription: string;
  keywords: string[];
  ogImage: string;
  footerText: string;
  maintenanceMode: boolean;
}

export const getSettings = cache(async (): Promise<SettingsData | null> => {
  await connectToDatabase();
  const doc = await SiteSettings.findOne({ key: "primary" }).lean();
  return doc ? (serialize(doc) as SettingsData) : null;
});
