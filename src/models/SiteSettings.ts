import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

const siteSettingsSchema = new Schema(
  {
    key: { type: String, default: "primary", unique: true },
    siteTitle: { type: String, default: "INKG Portfolio" },
    siteDescription: { type: String, default: "" },
    keywords: { type: [String], default: [] },
    ogImage: { type: String, default: "" },
    footerText: { type: String, default: "" },
    maintenanceMode: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export type SiteSettingsDocument = InferSchemaType<
  typeof siteSettingsSchema
> & { _id: mongoose.Types.ObjectId };

export const SiteSettings =
  models.SiteSettings || model("SiteSettings", siteSettingsSchema);
