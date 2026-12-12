import { glob } from 'astro/loaders'
import { defineCollection, z } from 'astro:content'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      order: z.number().optional(),
      image: image().optional(),
      tags: z.array(z.string()).optional(),
      authors: z.array(z.string()).optional(),
      draft: z.boolean().optional(),
      grouped: z.boolean().optional(),
    }),
})

const authors = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/authors' }),
  schema: () =>
    z.object({
      name: z.string(),
      avatar: z.string().optional(),
      bio: z.string().optional(),
      pronouns: z.string().optional(),
      website: z.string().url().optional(),
      github: z.string().url().optional(),
      twitter: z.string().url().optional(),
      linkedin: z.string().url().optional(),
      mail: z.string().optional(),
    }),
})

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      description: z.string(),
      tags: z.array(z.string()),
      image: image(),
      link: z.string().url(),
      startDate: z.coerce.date().optional(),
      endDate: z.coerce.date().optional(),
      /** Also list this project in the writing index (needs startDate). */
      featured: z.boolean().optional(),
      /** One-sentence description for the index row; falls back to description. */
      summary: z.string().optional(),
    }),
})
const publications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/publications' }),
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string(),
      venue: z.string(),
      href: z.string().url(),
      date: z.coerce.date(),
      authors: z.string(),
    }),
})

export const collections = { authors, blog, projects, publications }
