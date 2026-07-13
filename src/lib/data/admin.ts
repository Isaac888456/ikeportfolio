import "server-only";

import { connectToDatabase } from "@/lib/mongodb";
import { Project } from "@/models/Project";
import { Skill } from "@/models/Skill";
import { Service } from "@/models/Service";
import { Testimonial } from "@/models/Testimonial";
import { Message } from "@/models/Message";
import { Experience } from "@/models/Experience";
import { Education } from "@/models/Education";
import { Certification } from "@/models/Certification";
import { Technology } from "@/models/Technology";

export interface DashboardStats {
  projects: number;
  publishedProjects: number;
  featuredProjects: number;
  skills: number;
  services: number;
  experiences: number;
  education: number;
  certifications: number;
  technologies: number;
  testimonials: number;
  messages: number;
  unreadMessages: number;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  await connectToDatabase();

  const [
    projects,
    publishedProjects,
    featuredProjects,
    skills,
    services,
    experiences,
    education,
    certifications,
    technologies,
    testimonials,
    messages,
    unreadMessages,
  ] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ published: true }),
    Project.countDocuments({ featured: true }),
    Skill.countDocuments(),
    Service.countDocuments(),
    Experience.countDocuments(),
    Education.countDocuments(),
    Certification.countDocuments(),
    Technology.countDocuments(),
    Testimonial.countDocuments(),
    Message.countDocuments(),
    Message.countDocuments({ read: false }),
  ]);

  return {
    projects,
    publishedProjects,
    featuredProjects,
    skills,
    services,
    experiences,
    education,
    certifications,
    technologies,
    testimonials,
    messages,
    unreadMessages,
  };
}
