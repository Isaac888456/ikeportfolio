import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

/**
 * A single page view. Privacy-friendly: no IP addresses, no cookies, no
 * personal identifiers — only the path, the day, and the referrer host.
 */
const pageViewSchema = new Schema(
  {
    path: { type: String, required: true, trim: true, maxlength: 512, index: true },
    day: { type: String, required: true, index: true }, // YYYY-MM-DD (UTC)
    referrer: { type: String, default: "" }, // hostname only
  },
  { timestamps: true }
);

export type PageViewDocument = InferSchemaType<typeof pageViewSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const PageView = models.PageView || model("PageView", pageViewSchema);
