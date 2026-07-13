import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

const educationSchema = new Schema(
  {
    institution: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    field: { type: String, default: "" },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    description: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type EducationDocument = InferSchemaType<typeof educationSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Education = models.Education || model("Education", educationSchema);
