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

const caseStudy = z.object({
  /** Meta description for search engines and link previews. */
  description: z.string(),
  facts: z.array(z.object({ label: z.string(), value: z.string() })),
  repository: z.url(),
  /** Which figure follows which section, keyed by the heading's id. */
  figures: z.record(
    z.string(),
    z.enum(['architecture', 'retrieval', 'filter', 'benchmark', 'latency', 'stack', 'repository']),
  ),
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
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z
    .object({
      title: z.string(),
      order: z.number(),
      category: z.string(),
      /** published: full entry and page. planned: title only. hidden: not shown. */
      status: z.enum(['published', 'planned', 'hidden']),
      featured: z.boolean().default(false),
      summary: z.string().optional(),
      tags: z.array(z.string()).default([]),
      highlight: z
        .object({
          value: z.string(),
          comparison: z.string(),
          sample: z.string(),
          label: z.string(),
          note: z.string(),
        })
        .optional(),
      caseStudy: caseStudy.optional(),
    })
    .refine((data) => data.status !== 'published' || (data.summary && data.caseStudy), {
      message: 'A published project needs a summary and a caseStudy.',
    }),
});

export const collections = { projects };
