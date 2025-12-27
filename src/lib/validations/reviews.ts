import { z } from "zod";

export const reviewSchema = z.object({
  rating: z.number().min(1, "Rating must be at least 1").max(5, "Rating cannot exceed 5"),
  comment: z.string().min(1, "Comment is required"),
  customerImage: z.string().nullable().optional(),
  customerName: z.string().min(1, "Customer name is required"),
  profession: z.string().min(1, "Profession is required"),
  show: z.boolean().default(true),
});

export type ReviewSchema = z.infer<typeof reviewSchema>;
