/**
 * Project content. Each file in src/content/projects/ is one project; its file
 * name becomes the URL (/projects/<file-name>/).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const step = z.object({ label: z.string(), detail: z.string().optional() });

/** Box-and-arrow diagram: optional input, side-by-side lanes, optional merge. */
const flow = z.object({
  caption: z.string(),
  input: step.optional(),
  lanes: z.array(z.object({ title: z.string(), steps: z.array(step) })),
  merge: z.array(step).default([]),
});

const scores = z.array(z.number().min(0).max(1));

const figure = z.enum([
  'architecture',
  'retrieval',
  'filter',
  'benchmark',
  'latency',
  'stack',
  'repository',
  'pipeline',
  'formats',
  'sheet',
  'validation',
  'contributions',
]);

const notes = z.object({
  layout: z.enum(['grid', 'cards']),
  items: z.array(
    z.object({
      title: z.string(),
      meta: z.string().optional(),
      flag: z.string().optional(),
      points: z.array(z.string()),
    }),
  ),
});

const figureStat = z.object({ value: z.string(), label: z.string() });

/** Vertical pipeline grouped by where each stage runs. */
const pipeline = z.object({
  caption: z.string(),
  zones: z.array(
    z.object({
      name: z.string(),
      note: z.string().optional(),
      stages: z.array(
        z.object({
          label: z.string(),
          detail: z.string().optional(),
          aside: z.object({ label: z.string(), detail: z.string() }).optional(),
          branches: z
            .array(
              z.object({
                format: z.string(),
                steps: z.array(
                  z.object({ label: z.string(), detail: z.string(), fallback: z.string().optional() }),
                ),
              }),
            )
            .optional(),
        }),
      ),
    }),
  ),
});

const caseStudy = z.object({
  /** Header subtitle, when it should be shorter than the project summary. */
  lead: z.string().optional(),
  /** Meta description for search engines and link previews. */
  description: z.string(),
  facts: z.array(z.object({ label: z.string(), value: z.string() })),
  /** Leave out when the code is private. */
  repository: z.url().optional(),
  /** Which figure follows which section, keyed by the heading's id. */
  figures: z.record(z.string(), z.union([figure, z.array(figure)])),
  architecture: flow.optional(),
  retrieval: flow.optional(),
  filter: z
    .object({
      caption: z.string(),
      query: z.string(),
      filters: z.array(z.object({ field: z.string(), value: z.string() })),
      remainder: z.string(),
    })
    .optional(),
  benchmark: z
    .object({
      system: z.string(),
      baseline: z.string(),
      primary: z.object({ metric: z.string(), system: z.number(), baseline: z.number() }),
      catalog: z.string(),
      supporting: z.array(z.object({ metric: z.string(), value: z.string(), note: z.string() })),
      scope: z.string(),
      queriesCaption: z.string(),
      queries: z.array(z.object({ query: z.string(), system: z.number(), baseline: z.number() })),
      sample: z.object({
        title: z.string(),
        caption: z.string(),
        columns: z.array(z.string()),
        system: z.object({ name: z.string(), values: scores }),
        baseline: z.object({ name: z.string(), values: scores }),
      }),
    })
    .optional(),
  latency: z
    .object({
      caption: z.string(),
      scale: z.number().positive(),
      stages: z.array(
        z.object({ label: z.string(), min: z.number(), max: z.number(), total: z.boolean().default(false) }),
      ),
    })
    .optional(),
  stack: z.array(z.object({ group: z.string(), items: z.array(z.string()) })).optional(),
  pipeline: pipeline.optional(),
  formats: notes.optional(),
  sheet: z
    .object({
      title: z.string(),
      intro: z.string(),
      caption: z.string(),
      name: z.string(),
      columns: z.array(z.string()),
      section: z.string(),
      firstRow: z.number().int(),
      rows: z.array(z.array(z.string())),
    })
    .optional(),
  validation: z
    .object({
      panels: z.array(z.object({ title: z.string(), lead: figureStat, stats: z.array(figureStat) })),
      environment: z.array(z.object({ label: z.string(), value: z.string() })),
      scope: z.string(),
    })
    .optional(),
  contributions: notes.optional(),
});

/** Homepage flip card: a short front, with the detail on the back. */
const card = z.object({
  /** One line under the title on the front. */
  tagline: z.string(),
  description: z.string(),
  highlights: z.array(z.string()).length(3),
  stack: z.array(z.string()).min(1),
  role: z.string().optional(),
  art: z.enum(['search', 'documents', 'vision']),
  /** Where the card leads when the project has no case-study page. */
  link: z.object({ label: z.string(), href: z.string() }).optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z
    .object({
      title: z.string(),
      order: z.number(),
      category: z.string(),
      /** published: has a case-study page. planned: no page. hidden: not shown. */
      status: z.enum(['published', 'planned', 'hidden']),
      featured: z.boolean().default(false),
      summary: z.string().optional(),
      tags: z.array(z.string()).default([]),
      highlight: z
        .object({
          value: z.string(),
          /** Baseline figure, when the value is a comparison. */
          comparison: z.string().optional(),
          sample: z.string(),
          label: z.string(),
          note: z.string(),
        })
        .optional(),
      caseStudy: caseStudy.optional(),
      /** Featured projects with a card appear in the homepage gallery. */
      card: card.optional(),
    })
    .refine((data) => data.status !== 'published' || (data.summary && data.caseStudy), {
      message: 'A published project needs a summary and a caseStudy.',
    })
    .refine((data) => !data.card || data.status === 'published' || data.card.link, {
      message: 'A card for a project without a case-study page needs a link.',
    }),
});

export const collections = { projects };
