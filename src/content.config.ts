import { defineCollection, reference, type SchemaContext } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({
  label: z.string(),
  url: z.string(),
});

/*
 * Research media. The frame keeps a fixed aspect ratio, so a better source
 * can replace `src` later without changing the page layout.
 */
const mediaCommon = {
  /** Frame aspect ratio, e.g. "16/10". */
  ratio: z.string().regex(/^\d+\/\d+$/),
  /** Optional frame ratio for phones, e.g. "1/1" for a square clip. */
  ratioCompact: z.string().regex(/^\d+\/\d+$/).optional(),
  /** How the source fills the frame. */
  fit: z.enum(['contain', 'cover']).default('contain'),
  /** White-ground plots and renders sit on a plate (dimmed in dark mode). */
  mat: z.boolean().default(true),
  alt: z.string(),
  caption: z
    .object({
      label: z.string().optional(),
      text: z.string(),
    })
    .optional(),
};

const media = ({ image }: SchemaContext) =>
  z.discriminatedUnion('kind', [
    z.object({
      kind: z.literal('image'),
      src: image(),
      ...mediaCommon,
    }),
    z.object({
      kind: z.literal('video'),
      /** Path under public/. */
      src: z.string().startsWith('/'),
      /** Still frame shown before playback and for reduced motion. */
      poster: z.string().startsWith('/'),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      ...mediaCommon,
    }),
  ]);

const profile = defineCollection({
  loader: file('src/data/profile.yaml'),
  schema: z.object({
    name: z.string(),
    thesis: z.string(),
    role: z.string(),
    affiliation: z.string(),
    advisor: link.extend({ label: z.string() }),
    lab: link.extend({ short: z.string() }),
    intro: z.string(),
    bio: z.array(z.string()).min(1),
    interests: z.array(z.string()).min(1),
    perspective: z.array(z.string()).min(1),
    location: z.string(),
    email: z.email(),
    cv: z.string().startsWith('/'),
    scholar: z.url(),
    github: z.url(),
    linkedin: z.url(),
    description: z.string(),
  }),
});

const news = defineCollection({
  loader: file('src/data/news.yaml'),
  schema: z.object({
    /** As displayed, e.g. "Jun 2026". */
    date: z.string(),
    /** Machine-readable, e.g. "2026-06". */
    datetime: z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/),
    /** Plain text; [label](url) becomes a link. */
    text: z.string(),
    /** Display position, newest first (1 = top). */
    order: z.number().int().positive(),
  }),
});

const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.object({
    kind: z.enum(['research', 'education']),
    org: z.string(),
    role: z.string(),
    dates: z.string(),
    order: z.number().int(),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    year: z.number().int(),
    /** Position within its year on /publications/ (1 = first). */
    order: z.number().int().positive(),
    /** Short venue and year, e.g. "IROS 2026". */
    badge: z.string(),
    /** Full venue as cited. */
    venue: z.string(),
    links: z.array(link).default([]),
    /** Internal or external project this paper belongs to. */
    project: reference('projects').optional(),
    /** Position in the homepage Selected Publications list. */
    selected: z.number().int().positive().optional(),
    abstract: z.string().optional(),
    bibtex: z.string(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: (ctx) =>
    z.object({
      title: z.string(),
      /** Position in homepage Featured Research (1 = first). */
      featured: z.number().int().positive().optional(),
      summary: z.string(),
      /** Set when the project page lives elsewhere; no internal page is built. */
      external: z.url().optional(),
      /** Media for the homepage feature. */
      media: media(ctx),
      /** Internal project page. The Markdown body is the page's lead. */
      page: z
        .object({
          description: z.string(),
          affiliation: z.string(),
          /** Extra links beside Paper and arXiv, e.g. an earlier project site. */
          links: z.array(link).default([]),
          experiments: z.array(media(ctx)).min(1),
          results: z
            .array(z.object({ value: z.string(), label: z.string() }))
            .default([]),
          figures: z.array(media(ctx)).default([]),
          /** Poster image for social previews, under public/. */
          ogImage: z.string().startsWith('/').optional(),
        })
        .optional(),
    }),
});

export const collections = { profile, news, experience, publications, projects };
