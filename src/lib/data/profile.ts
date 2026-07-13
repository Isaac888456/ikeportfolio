import "server-only";

import { cache } from "react";

import { connectToDatabase } from "@/lib/mongodb";
import { serialize } from "@/lib/utils";
import { Profile } from "@/models/Profile";

export interface ProfileData {
  _id: string;
  fullName: string;
  role: string;
  tagline: string;
  bio: string[];
  heroBadge: string;
  heroHeadline: string;
  heroHighlight: string;
  heroSubheading: string;
  location: string;
  email: string;
  phone: string;
  avatarUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  resumeUpdatedAt: string | null;
  availableForWork: boolean;
  yearsExperience: number;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    whatsapp: string;
  };
}

export const getProfile = cache(async (): Promise<ProfileData | null> => {
  await connectToDatabase();
  const doc = await Profile.findOne({ key: "primary" }).lean();
  return doc ? (serialize(doc) as ProfileData) : null;
});
