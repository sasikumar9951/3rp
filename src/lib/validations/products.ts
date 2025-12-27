import { z } from "zod";

export const productSchema = z.object({
  productId: z.string().min(1, "Product ID is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  longDescription: z.string().min(1, "Long description is required"),
  price: z.number().positive("Price must be a positive number"),
  mainImage: z.string().nullable().optional(),
  images: z.array(z.string().nullable()).optional(),
});

export type ProductSchema = z.infer<typeof productSchema>;