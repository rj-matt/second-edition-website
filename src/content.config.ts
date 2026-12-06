// Content collections. Each entry is a Markdown file whose front matter must
// match its schema, so a missing or misspelled field fails `npm run check` and
// the build instead of reaching the live site. See docs/content-guide.md.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const engagementNames = ['Assessment', 'Refresh', 'Transformation', 'Launch', 'Care'] as const;

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.enum(engagementNames),
    order: z.number().int().min(1).max(5),
    tagline: z.string().max(60),
    forWho: z.string(),
    includes: z.array(z.string()).min(1),
    outcome: z.string(),
    duration: z.string(),
    draft: z.boolean().default(true),
  }),
});

const organizationTypes = [
  'Local service',
  'Shop or restaurant',
  'Church or faith community',
  'Nonprofit',
  'Professional practice',
  'Other',
] as const;

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z
    .object({
      client: z.string(),
      organizationType: z.enum(organizationTypes),
      engagement: z.enum(engagementNames),
      // Concept or self-initiated work, shown with a visible "Concept" label.
      concept: z.boolean().default(false),
      // Written client permission is on file (stored outside the repository).
      permissionOnFile: z.boolean().default(false),
      summary: z.string().max(160),
      startedWith: z.string(),
      kept: z.string(),
      changed: z.string(),
      // Only outcomes the client has confirmed.
      outcome: z.string().optional(),
      quote: z.object({ text: z.string(), attribution: z.string() }).optional(),
      order: z.number().int().default(99),
      draft: z.boolean().default(true),
    })
    .refine((entry) => entry.draft || entry.concept || entry.permissionOnFile, {
      message:
        'A published client case study needs permissionOnFile: true. Mark concept work with concept: true.',
      path: ['permissionOnFile'],
    }),
});

// Sample preliminary summaries (D41). The Stage 1 sample is a real assessment,
// anonymized and shared with the organization's written permission. The real
// name never appears in this repository or on the page; `publicLabel`
// describes the organization instead ("A church in Pleasant Hill, CA").
const summaries = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/summaries' }),
  schema: z
    .object({
      publicLabel: z.string().max(80),
      organizationType: z.enum(organizationTypes),
      // `real-anonymized` is shown as "A real assessment, shared with
      // permission"; `fictional` as "An invented example".
      source: z.enum(['real-anonymized', 'fictional']),
      // Written permission is on file (stored outside the repository).
      permissionOnFile: z.boolean().default(false),
      draft: z.boolean().default(true),
    })
    .refine((entry) => entry.draft || entry.source === 'fictional' || entry.permissionOnFile, {
      message:
        'A published real summary needs permissionOnFile: true. Invented examples use source: fictional.',
      path: ['permissionOnFile'],
    }),
});

export const collections = { services, work, summaries };
