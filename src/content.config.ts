import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      number: z.string(),
      title: z.string(),
      quote: z.string().optional(),
      quoteAuthor: z.string().optional(),
      category: z.enum(['professional', 'academic']),
      typology: z.string(),
      filterGroup: z.enum(['residential', 'cultural-civic', 'workplace-hospitality', 'urban']),
      year: z.string(),
      location: z.string(),
      role: z.string(),
      firmOrContext: z.string(),
      status: z.string(),
      scale: z.string().optional(),
      summary: z.string(),
      heroImage: image(),
      heroAlt: z.string(),
      heroCaption: z.string().optional(),
      aspectHint: z.enum(['landscape', 'portrait', 'wide']).default('landscape'),
      gallery: z.array(
        z.object({
          sectionTitle: z.string().optional(),
          layout: z.enum(['full', 'diptych', 'triptych', 'drawing-full', 'drawing-diptych']),
          caption: z.string().optional(),
          items: z.array(
            z.object({
              src: image(),
              alt: z.string(),
              caption: z.string().optional(),
              isPlan: z.boolean().default(false),
            })
          ),
        })
      ),
    }),
});

export const collections = { projects };
