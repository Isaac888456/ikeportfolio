import "server-only";

import { connectToDatabase } from "@/lib/mongodb";
import { serialize } from "@/lib/utils";
import { Testimonial } from "@/models/Testimonial";

export interface TestimonialData {
  _id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarUrl: string;
  published: boolean;
  order: number;
}

export async function getPublishedTestimonials(): Promise<TestimonialData[]> {
  await connectToDatabase();
  const docs = await Testimonial.find({ published: true })
    .sort({ order: 1, createdAt: -1 })
    .lean();
  return serialize(docs) as TestimonialData[];
}

export async function getAllTestimonials(): Promise<TestimonialData[]> {
  await connectToDatabase();
  const docs = await Testimonial.find().sort({ order: 1, createdAt: -1 }).lean();
  return serialize(docs) as TestimonialData[];
}

export async function getTestimonialById(
  id: string
): Promise<TestimonialData | null> {
  await connectToDatabase();
  const doc = await Testimonial.findById(id).lean();
  return doc ? (serialize(doc) as TestimonialData) : null;
}
