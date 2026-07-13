import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

const certificationSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    issueDate: { type: Date, required: true },
    credentialUrl: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type CertificationDocument = InferSchemaType<
  typeof certificationSchema
> & { _id: mongoose.Types.ObjectId };

export const Certification =
  models.Certification || model("Certification", certificationSchema);
