import { ProjectCategory } from "@/generated/prisma";

export interface Project {
  projectId: string;
  category: ProjectCategory;
  href: string;
  github: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  features: string[];
  techStack: string[];
  mainImage: string | null;
  images: string[];
  views: number;
  date: string;
  repoCount: number;
}
