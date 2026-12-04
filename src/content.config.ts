import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localeEnum = z.enum(['es', 'en', 'pt']);
const diagramEnum = z.enum([
  'metrology',
  'safety',
  'intralogistics',
  'installations',
  'simulation',
  'automation',
  'mechanical',
  'plc',
  'robotics',
  'networks',
]);

const services = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/services' }),
  schema: z.object({
    translationKey: z.string(),
    lang: localeEnum,
    order: z.number().int().min(1).max(10),
    code: z.string(),
    title: z.string(),
    shortTitle: z.string(),
    summary: z.string(),
    category: z.string(),
    diagram: diagramEnum,
    tools: z.array(z.string()).min(1),
    deliverables: z.array(z.string()).min(1),
    applications: z.array(z.string()).min(1),
    benefits: z.array(z.string()).min(1),
    standards: z.array(z.string()).optional(),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    translationKey: z.string(),
    lang: localeEnum,
    order: z.number().int().min(1),
    code: z.string(),
    title: z.string(),
    sector: z.string(),
    summary: z.string(),
    challenge: z.string(),
    solution: z.string(),
    diagram: diagramEnum,
    isSimulated: z.literal(true),
    stack: z.array(z.string()).min(1),
    metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ).min(2),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/news' }),
  schema: z.object({
    translationKey: z.string(),
    lang: localeEnum,
    title: z.string(),
    summary: z.string(),
    publishedAt: z.string(),
    displayDate: z.string(),
    readTimeMinutes: z.number().int().min(1),
    category: z.string(),
    diagram: diagramEnum,
    author: z.string(),
    highlights: z.array(z.string()).min(2),
  }),
});

export const collections = {
  services,
  'case-studies': caseStudies,
  news,
};
