import "server-only";

import { connectToDatabase } from "@/lib/mongodb";
import { serialize } from "@/lib/utils";
import { Skill } from "@/models/Skill";
import { Service } from "@/models/Service";
import { Experience } from "@/models/Experience";
import { Education } from "@/models/Education";
import { Certification } from "@/models/Certification";
import { Technology } from "@/models/Technology";

export interface SkillData {
  _id: string;
  name: string;
  category: string;
  level: number;
  order: number;
}

export interface ServiceData {
  _id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface ExperienceData {
  _id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | null;
  description: string;
  highlights: string[];
  order: number;
}

export interface EducationData {
  _id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string | null;
  description: string;
  order: number;
}

export interface CertificationData {
  _id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialUrl: string;
  order: number;
}

export interface TechnologyData {
  _id: string;
  name: string;
  category: string;
  order: number;
}

const byOrder = { order: 1 } as const;

export async function getSkills(): Promise<SkillData[]> {
  await connectToDatabase();
  return serialize(await Skill.find().sort(byOrder).lean()) as SkillData[];
}

/** Skills grouped by their category, preserving order. */
export async function getSkillsGrouped(): Promise<
  { category: string; skills: SkillData[] }[]
> {
  const skills = await getSkills();
  const map = new Map<string, SkillData[]>();
  for (const skill of skills) {
    const list = map.get(skill.category) ?? [];
    list.push(skill);
    map.set(skill.category, list);
  }
  return Array.from(map, ([category, skills]) => ({ category, skills }));
}

export async function getServices(): Promise<ServiceData[]> {
  await connectToDatabase();
  return serialize(await Service.find().sort(byOrder).lean()) as ServiceData[];
}

export async function getSkillById(id: string): Promise<SkillData | null> {
  await connectToDatabase();
  const doc = await Skill.findById(id).lean();
  return doc ? (serialize(doc) as SkillData) : null;
}

export async function getServiceById(id: string): Promise<ServiceData | null> {
  await connectToDatabase();
  const doc = await Service.findById(id).lean();
  return doc ? (serialize(doc) as ServiceData) : null;
}

export async function getExperiences(): Promise<ExperienceData[]> {
  await connectToDatabase();
  const docs = await Experience.find()
    .sort({ order: 1, startDate: -1 })
    .lean();
  return serialize(docs) as ExperienceData[];
}

export async function getEducation(): Promise<EducationData[]> {
  await connectToDatabase();
  const docs = await Education.find().sort({ order: 1, startDate: -1 }).lean();
  return serialize(docs) as EducationData[];
}

export async function getCertifications(): Promise<CertificationData[]> {
  await connectToDatabase();
  const docs = await Certification.find()
    .sort({ order: 1, issueDate: -1 })
    .lean();
  return serialize(docs) as CertificationData[];
}

export async function getTechnologies(): Promise<TechnologyData[]> {
  await connectToDatabase();
  const docs = await Technology.find().sort(byOrder).lean();
  return serialize(docs) as TechnologyData[];
}

export async function getExperienceById(
  id: string
): Promise<ExperienceData | null> {
  await connectToDatabase();
  const doc = await Experience.findById(id).lean();
  return doc ? (serialize(doc) as ExperienceData) : null;
}

export async function getEducationById(
  id: string
): Promise<EducationData | null> {
  await connectToDatabase();
  const doc = await Education.findById(id).lean();
  return doc ? (serialize(doc) as EducationData) : null;
}

export async function getCertificationById(
  id: string
): Promise<CertificationData | null> {
  await connectToDatabase();
  const doc = await Certification.findById(id).lean();
  return doc ? (serialize(doc) as CertificationData) : null;
}

export async function getTechnologyById(
  id: string
): Promise<TechnologyData | null> {
  await connectToDatabase();
  const doc = await Technology.findById(id).lean();
  return doc ? (serialize(doc) as TechnologyData) : null;
}
