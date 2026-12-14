import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

const reviews = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/reviews" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    product: z.string(),
    brand: z.string(),
    category: z.enum(["عطور رجالية", "عطور نسائية", "عطور للجنسين", "عناية بالبشرة", "مكياج", "إلكترونيات"]),
    // المفتاح المقابل في src/data/affiliate-links.json
    linkKey: z.string(),
    // research = مبنية على البحث، personal = جرّبناه بأنفسنا
    basis: z.enum(["research", "personal"]),
    verdict: z.string(),
    bestFor: z.array(z.string()),
    notFor: z.array(z.string()),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    faq,
  }),
});

const comparisons = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/comparisons" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    basis: z.enum(["research", "personal"]),
    products: z
      .array(z.object({ name: z.string(), linkKey: z.string(), review: z.string().optional() }))
      .length(2),
    table: z.array(z.object({ criterion: z.string(), a: z.string(), b: z.string() })),
    chooseA: z.string(),
    chooseB: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    faq,
  }),
});

export const collections = { reviews, comparisons };
