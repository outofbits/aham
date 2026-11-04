/**
 * Content collections config — Astro v7 format.
 *
 * Each collection uses the `glob` loader and a Zod schema.
 * A missing or malformed field fails the build (no broken pages).
 */
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(200),
    duration: z.string(),
    format: z.enum(["in-person", "online", "both"]),
    price: z.string(),
    order: z.number(),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/faq" }),
  schema: z.object({ question: z.string(), order: z.number() }),
});

export const collections = { services, faq };
