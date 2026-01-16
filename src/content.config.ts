import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      topic: z.string(),
      publicationDate: z.date(),
      image: image().optional(),
      imageAltText: z.string().optional(),
    }),
});

export const collections = { blog };
