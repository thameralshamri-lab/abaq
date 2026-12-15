import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

// المراجعات العربية في src/content/reviews والإنجليزية في src/content/en/reviews بنفس اسم الملف.
// قيمة category تبقى بالعربي في اللغتين (هي معرّف القسم)، وتُترجم عند العرض.
const reviewSchema = z.object({
    title: z.string(),
    description: z.string(),
    product: z.string(),
    brand: z.string(),
    category: z.enum(["عطور رجالية", "عطور نسائية", "عطور للجنسين", "عناية بالبشرة", "مكياج"]),
    // «المعرّف» الخاص بالمنتج في جدول Google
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
  });

const comparisonSchema = z.object({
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
  });

const reviews = defineCollection({ loader: glob({ pattern: "*.md", base: "./src/content/reviews" }), schema: reviewSchema });
const reviewsEn = defineCollection({ loader: glob({ pattern: "*.md", base: "./src/content/en/reviews" }), schema: reviewSchema });
const comparisons = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/comparisons" }),
  schema: comparisonSchema,
});
const comparisonsEn = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/en/comparisons" }),
  schema: comparisonSchema,
});

export const collections = { reviews, reviewsEn, comparisons, comparisonsEn };
