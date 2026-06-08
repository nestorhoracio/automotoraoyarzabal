import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const autosCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/autos' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    year: z.number(),
    brand: z.string(),
    model: z.string(),
    price: z.number(),
    currency: z.string().default('USD'),
    km: z.number(),
    fuel: z.enum(['Nafta', 'Diesel', 'Híbrido', 'Eléctrico']),
    transmission: z.enum(['Manual', 'Automático']),
    color: z.string(),
    type: z.enum(['Auto', 'SUV', 'Camioneta', 'Furgón']),
    featured: z.boolean().default(false),
    images: z.array(z.string()),
    description: z.string(),
    publishedAt: z.date().default(new Date()),
  }),
});

export const collections = {
  autos: autosCollection,
};
