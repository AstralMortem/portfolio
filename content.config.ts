import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      source: 'projects/*.md',
      // Specify the type of content in this collection
      type: 'page',
      schema: z.object({
        date: z.string(),
        kind: z.enum(['client', 'product', 'opensource']),
        order: z.number(),
        category: z.string(),
        timeline: z.string(),
        role: z.string().optional(),
        preview: z.string().optional(),
        flow: z.array(z.string()).optional(),
        stack: z.array(z.string()),
        gallery: z.array(z.string()).optional(),
        repoUrl: z.string().optional(),
        docUrl: z.string().optional()
      })
    })
  }
})
