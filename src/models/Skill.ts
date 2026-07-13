import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

const skillSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    // Proficiency 0–100 for the progress bar.
    level: { type: Number, default: 80, min: 0, max: 100 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type SkillDocument = InferSchemaType<typeof skillSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Skill = models.Skill || model("Skill", skillSchema);
