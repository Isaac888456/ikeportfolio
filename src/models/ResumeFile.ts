import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

// The CV itself, stored in MongoDB and served from /api/resume. Keeping the
// bytes in our own database sidesteps Cloudinary's PDF-delivery restriction
// on free accounts (uploads succeed but the delivery URL returns 401).
const resumeFileSchema = new Schema(
  {
    // Singleton discriminator so we always upsert the same document.
    key: { type: String, default: "primary", unique: true },
    fileName: { type: String, required: true, trim: true },
    contentType: { type: String, required: true },
    size: { type: Number, default: 0 },
    data: { type: Buffer, required: true },
  },
  { timestamps: true }
);

export type ResumeFileDocument = InferSchemaType<typeof resumeFileSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const ResumeFile =
  models.ResumeFile || model("ResumeFile", resumeFileSchema);
