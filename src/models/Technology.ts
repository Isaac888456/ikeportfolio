import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

const technologySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, default: "Other", trim: true, index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type TechnologyDocument = InferSchemaType<typeof technologySchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Technology =
  models.Technology || model("Technology", technologySchema);
