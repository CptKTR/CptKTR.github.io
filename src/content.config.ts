import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Clean content schema — gate 3 (art direction + implementation).
 * One source of truth per string; no skin variants, no slot manifests.
 * Optional fields (role / scope / evidence / alt) stay absent until copy is
 * researched — nothing is invented to fill them.
 */

const projects = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      year: z.string().min(1),
      group: z.enum(['lbe', 'attractions', 'games', 'rd']),
      ledgerOrder: z.number().int(),
      indexOrder: z.number().int(),
      line: z.string().min(1),
      /** Short line for the record highlight card (only the three highlighted projects). */
      highlight: z.string().optional(),
      /** Copy-research fields (optional until written). */
      role: z.string().optional(),
      scope: z.string().optional(),
      evidence: z.string().optional(),
      image: image(),
      imageAlt: z.string().optional(),
    }),
});

const games = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/games' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      order: z.number().int(),
      description: z.string().min(1),
      status: z.enum(['prototype', 'in-development', 'released']),
      itchUrl: z.url(),
      image: image(),
      imageAlt: z.string().optional(),
    }),
});

const music = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/music' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      artist: z.string().min(1),
      medium: z.string().min(1),
      order: z.number().int(),
      description: z.string().optional(),
      /** Absent until confirmed; the page shows the research marker meanwhile. */
      status: z.enum(['prototype', 'in-development', 'released']).optional(),
      tracks: z.number().int().optional(),
      released: z.string().optional(),
      albumUrl: z.url(),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/gallery' }),
  schema: ({ image }) =>
    z.object({
      order: z.number().int(),
      media: z.enum(['art', 'photo']),
      title: z.string().min(1),
      image: image(),
      objectPosition: z.string().optional(),
      alt: z.string().optional(),
    }),
});

const site = defineCollection({
  loader: glob({ pattern: 'site.yaml', base: './src/content/site' }),
  schema: ({ image }) =>
    z.object({
      identity: z.string().min(1),
      email: z.email(),
      eyebrow: z.string().min(1),
      headline: z.array(z.string().min(1)).min(1),
      deck: z.string().min(1),
      nav: z.object({
        skip: z.string().min(1),
        record: z.string().min(1),
        originals: z.string().min(1),
        whatsNext: z.string().min(1),
        bio: z.string().min(1),
      }),
      highlights: z.object({
        heading: z.string().min(1),
        slugs: z.array(z.string()).length(3),
      }),
      groups: z.object({
        lbe: z.string().min(1),
        attractions: z.string().min(1),
        games: z.string().min(1),
        rd: z.string().min(1),
      }),
      turn: z.object({
        header: z.string().min(1),
        description: z.string().min(1),
        linkLabel: z.string().min(1),
        linkUrl: z.url(),
        media: image(),
        shots: z.array(image()).length(3),
      }),
      originals: z.object({
        lede: z.string().min(1),
        playlistTitle: z.string().min(1),
        listenLabel: z.string().min(1),
        art: z.object({
          heading: z.string().min(1),
          plateCount: z.string().min(1),
        }),
      }),
      next: z.object({
        title: z.string().min(1),
        copy: z.string().min(1),
        link: z.string().min(1),
      }),
      bio: z.object({
        heading: z.string().min(1),
        label: z.string().min(1),
        text: z.string().min(1),
        contactLabel: z.string().min(1),
      }),
      motion: z.object({
        marginalia: z.array(z.string().min(1)).length(3),
        copyLabel: z.string().min(1),
        colophon: z.string().min(1),
        viewFullFrame: z.string().min(1),
        fullFrame: z.string().min(1),
        close: z.string().min(1),
      }),
    }),
});

export const collections = { projects, games, music, gallery, site };
