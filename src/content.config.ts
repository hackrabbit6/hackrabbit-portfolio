import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    label: z.string(),
    text: z.string(),
    cat: z.enum(['work', 'personal']).default('personal'),
    status: z.enum(['live', 'oss', 'case', 'wip']).default('oss'),
    order: z.number().default(50),
    demoUrl: z.string().optional(),
    repo: z.string().optional(),
    cover: z.string().optional(),
    frame: z.tuple([z.number(), z.number(), z.number()]).default([52, 46, 300]),
    stack: z.array(z.string()).default([]),
    date: z.string().optional(),
  }),
})

export const collections = { projects }
