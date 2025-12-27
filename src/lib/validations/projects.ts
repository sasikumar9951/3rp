import { ProjectCategory } from "@/generated/prisma";
import { z } from "zod";

export const projectSchema = z.object({
  projectId: z.string().min(1, "Project ID is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  longDescription: z.string().default(""),
  category: z.enum(ProjectCategory, {
    error:
      "Invalid category. Must be one of: side-project, client-work, open-source",
  }),
  href: z.string().optional(),
  github: z.string().optional(),
  tags: z.array(z.string()).optional().default([]),
  features: z.array(z.string()).optional().default([]),
  techStack: z.array(z.string()).optional().default([]),
  mainImage: z.string().nullable().optional(),
  images: z.array(z.string()).optional().default([]),
});

export type ProjectSchema = z.infer<typeof projectSchema>;
