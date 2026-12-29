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
        color: z.string(),
        ink: z.enum(['light', 'dark']), // text colour on top of `color`
        category: z.string(),
        timeline: z.string(),
        role: z.string().optional(),
        preview: z.string().optional(),
        flow: z.array(z.string()).optional(),
        stack: z.array(z.string()),
        gallery: z.array(z.string()).optional(),
        result: z.string().optional(),
        demo: z.enum(['match', 'load']).optional(),
        demoData: z.boolean().optional(),
        designScreens: z.boolean().optional(), // phone screens of a design I did not make
        repoUrl: z.string().optional(),
        docUrl: z.string().optional()
      })
    }),
    // Only the translated fields; everything else comes from the English file with the same name.
    projects_uk: defineCollection({
      source: 'uk/projects/*.md',
      type: 'page',
      schema: z.object({
        category: z.string(),
        timeline: z.string(),
        role: z.string().optional(),
        result: z.string().optional(),
        flow: z.array(z.string()).optional()
      })
    })
  }
})
