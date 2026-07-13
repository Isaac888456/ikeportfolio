import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

const socialSchema = new Schema(
  {
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    twitter: { type: String, default: "" },
    whatsapp: { type: String, default: "" },
  },
  { _id: false }
);

const profileSchema = new Schema(
  {
    // Singleton discriminator so we always upsert the same document.
    key: { type: String, default: "primary", unique: true },
    fullName: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    tagline: { type: String, default: "" },
    bio: { type: [String], default: [] },
    // Hero section (editable)
    heroBadge: { type: String, default: "Available for work" },
    heroHeadline: { type: String, default: "" },
    heroHighlight: { type: String, default: "" },
    heroSubheading: { type: String, default: "" },
    location: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    avatarUrl: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    resumeFileName: { type: String, default: "" },
    resumeUpdatedAt: { type: Date, default: null },
    availableForWork: { type: Boolean, default: true },
    yearsExperience: { type: Number, default: 0 },
    socials: { type: socialSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export type ProfileDocument = InferSchemaType<typeof profileSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Profile = models.Profile || model("Profile", profileSchema);
