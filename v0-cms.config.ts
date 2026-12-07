import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects', body: false, titleField: 'title',
      schema: z.object({
        title: z.string(), description: fields.textarea(), images: z.array(z.string()),
        tags: fields.tags(), category: z.string(), date: z.string(),
        link: z.string().optional(), github: z.string().optional(),
      }),
    }),
  },
})
