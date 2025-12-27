import { z } from "zod";

export const integrationSchema = z.object({
  name: z.string().min(1, "Integration name is required"),
  image: z.string().min(1, "Integration image is required"),
});

export type IntegrationSchema = z.infer<typeof integrationSchema>;
