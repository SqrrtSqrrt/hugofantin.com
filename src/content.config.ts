import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      tags: z.array(z.string()),
      featured: z.boolean(),
      order: z.number(),
      draft: z.boolean().default(false),
      repo: z.url().optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageCredit: z.string().optional(),
    }),
});

export const STATUSES = ['earned', 'in-progress', 'planned'] as const;

const certifications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/certifications' }),
  schema: z
    .object({
      name: z.string(),
      issuer: z.string(),
      status: z.enum(STATUSES),
      date: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'date must be YYYY-MM').optional(),
      verifyUrl: z.url().optional(),
    })
    .refine((c) => c.status !== 'earned' || (c.date && c.verifyUrl), {
      message: 'an earned certification needs date and verifyUrl',
    }),
});

export const collections = { projects, certifications };
