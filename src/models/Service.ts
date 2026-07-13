import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

const serviceSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    // lucide-react icon name (e.g. "Code", "Server", "Palette").
    icon: { type: String, default: "Sparkles" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type ServiceDocument = InferSchemaType<typeof serviceSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Service = models.Service || model("Service", serviceSchema);
