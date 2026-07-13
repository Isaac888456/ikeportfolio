import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

const testimonialSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, default: "" }, // job title
    company: { type: String, default: "" },
    quote: { type: String, required: true, trim: true, maxlength: 1000 },
    avatarUrl: { type: String, default: "" },
    published: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type TestimonialDocument = InferSchemaType<typeof testimonialSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Testimonial =
  models.Testimonial || model("Testimonial", testimonialSchema);
